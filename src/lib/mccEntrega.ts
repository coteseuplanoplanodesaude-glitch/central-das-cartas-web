/**
 * Fila persistente (outbox) da integração Central → MCC.
 *
 * Problema que resolve: antes, `encaminharLeadMcc` era chamada uma única vez
 * na criação do lead; se o MCC estivesse fora ou recusasse, a entrega se
 * perdia (ficava só o log). Agora a criação do lead ENFILEIRA um registro
 * `MccEntrega` na mesma transação, e o cron /api/cron/mcc-entregas processa
 * os pendentes vencidos com reenvio e espera crescente até o limite de
 * tentativas — quando vira FALHA_DEFINITIVA e dispara o alerta.
 *
 * Idempotência local: `leadId` é único na fila — o mesmo lead nunca entra
 * duas vezes. O reenvio usa o mesmo payload derivado do lead (mesmo
 * submissionId/externalId), e a janela de deduplicação do MCC por contato
 * cobre reenvios próximos. Limite honesto: se o MCC gravar o lead e a
 * resposta se perder (timeout depois da gravação), o reenvio depende da
 * deduplicação do lado do MCC — a fila, sozinha, não garante
 * exactly-once na ponta remota, só at-least-once sem duplicar a fila.
 *
 * Desligado por padrão: sem MCC_SITE_LEAD_INGEST_URL e
 * MCC_SITE_LEAD_INGEST_TOKEN (ver destinoMcc em mccLead.ts), nenhum
 * registro é criado e nada é processado — comportamento "desligado"
 * preservado.
 */
import { destinoMcc, encaminharLeadMcc, type LeadParaMcc } from "./mccLead";

/** Tentativas de envio por entrega antes de virar FALHA_DEFINITIVA. */
export const MAX_TENTATIVAS_MCC = 5;

/**
 * Espera após a n-ésima falha (índice n-1): 5 min, 30 min, 2 h, 6 h.
 * A 5ª falha não reagenda — vira FALHA_DEFINITIVA (o degrau seguinte da
 * escada seria 24 h, que só existiria se o limite fosse maior).
 */
export const ESPERAS_MCC_MS = [
  5 * 60 * 1000,
  30 * 60 * 1000,
  2 * 60 * 60 * 1000,
  6 * 60 * 60 * 1000,
  24 * 60 * 60 * 1000,
];

/** Reagendamento quando o MCC está "desligado" na hora do processamento
 * (configuração removida depois do enfileiramento): não queima tentativa,
 * porque a falha não é do MCC — só empurra para o fim da escada. */
export const ESPERA_DESLIGADO_MS = ESPERAS_MCC_MS[ESPERAS_MCC_MS.length - 1];

export type StatusEntregaMcc = "PENDENTE" | "ENVIADA" | "FALHA_DEFINITIVA";

export interface EntregaMccRegistro {
  id: string;
  leadId: string;
  status: StatusEntregaMcc;
  tentativas: number;
  proximaTentativaEm: Date;
  ultimoErro: string | null;
  enviadaEm: Date | null;
}

/** Espera após a falha de número `tentativas` (1-based). */
export function esperaAposFalhaMs(tentativas: number): number {
  const indice = Math.min(Math.max(tentativas, 1), ESPERAS_MCC_MS.length) - 1;
  return ESPERAS_MCC_MS[indice];
}

/** Superfície mínima do banco que o enfileiramento usa (a transação do Prisma satisfaz). */
export interface TxEnfileiramento {
  mccEntrega: {
    upsert(args: {
      where: { leadId: string };
      create: { leadId: string };
      update: Record<string, never>;
    }): Promise<unknown>;
  };
}

/**
 * Enfileira a entrega do lead ao MCC. Chamado dentro da transação de
 * criação do lead: ou o lead e a entrega nascem juntos, ou nenhum dos dois.
 * Sem configuração do MCC, não cria registro nenhum (retorna false).
 * O upsert pela unicidade do leadId torna a chamada idempotente.
 */
export async function enfileirarEntregaMcc(
  tx: TxEnfileiramento,
  leadId: string,
  env: Record<string, string | undefined> = process.env
): Promise<boolean> {
  if (!destinoMcc(env)) return false;
  await tx.mccEntrega.upsert({
    where: { leadId },
    create: { leadId },
    update: {},
  });
  return true;
}

/** Superfície mínima do banco que o processador usa (o Prisma satisfaz). */
export interface LojaEntregasMcc {
  /** Pendentes com proximaTentativaEm <= agora, mais antigas primeiro. */
  pendentesVencidas(agora: Date, limite: number): Promise<EntregaMccRegistro[]>;
  buscarLead(leadId: string): Promise<LeadParaMcc | null>;
  marcarEnviada(id: string, em: Date): Promise<void>;
  registrarFalha(
    id: string,
    dados: {
      tentativas: number;
      ultimoErro: string;
      proximaTentativaEm: Date | null;
      definitiva: boolean;
    }
  ): Promise<void>;
  reagendarSemQueimarTentativa(id: string, proximaTentativaEm: Date): Promise<void>;
}

export interface ResultadoProcessamentoMcc {
  processadas: number;
  enviadas: number;
  reagendadas: number;
  falhasDefinitivas: number;
  desligadas: number;
}

/**
 * Processa as entregas pendentes vencidas. Dependências injetáveis para
 * teste (loja, envio, alerta); em produção a rota do cron monta as reais.
 *
 * - "enviado" → ENVIADA com enviadaEm.
 * - "falhou" → tentativas+1; abaixo do limite, reagenda com a espera da
 *   escada; no limite, FALHA_DEFINITIVA e alerta (o alerta nunca derruba o
 *   processamento — falha dele é só logada).
 * - "desligado" → configuração sumiu depois do enfileiramento: reagenda
 *   sem queimar tentativa.
 * - Lead inexistente (apagado sem cascata, ex.: limpeza manual) → conta
 *   como falha com o erro nomeado, seguindo a mesma escada.
 */
export async function processarEntregasMcc(deps: {
  loja: LojaEntregasMcc;
  enviar?: (lead: LeadParaMcc) => Promise<"enviado" | "desligado" | "falhou">;
  alertarFalhaDefinitiva?: (
    entrega: EntregaMccRegistro,
    lead: LeadParaMcc | null
  ) => Promise<void>;
  agora?: Date;
  limite?: number;
}): Promise<ResultadoProcessamentoMcc> {
  const enviar = deps.enviar ?? ((lead: LeadParaMcc) => encaminharLeadMcc(lead));
  const agora = deps.agora ?? new Date();
  const limite = deps.limite ?? 20;
  const resultado: ResultadoProcessamentoMcc = {
    processadas: 0,
    enviadas: 0,
    reagendadas: 0,
    falhasDefinitivas: 0,
    desligadas: 0,
  };

  const pendentes = await deps.loja.pendentesVencidas(agora, limite);

  // Sequencial de propósito: a fila é pequena (leads do site) e o envio tem
  // timeout próprio; paralelizar só aumentaria a pressão sobre o MCC.
  for (const entrega of pendentes) {
    resultado.processadas++;
    const lead = await deps.loja.buscarLead(entrega.leadId);

    if (!lead) {
      const tentativas = entrega.tentativas + 1;
      const definitiva = tentativas >= MAX_TENTATIVAS_MCC;
      await deps.loja.registrarFalha(entrega.id, {
        tentativas,
        ultimoErro: "Lead não encontrado no banco da Central.",
        proximaTentativaEm: definitiva
          ? null
          : new Date(agora.getTime() + esperaAposFalhaMs(tentativas)),
        definitiva,
      });
      if (definitiva) {
        resultado.falhasDefinitivas++;
        await alertar(deps, { ...entrega, tentativas }, null);
      } else {
        resultado.reagendadas++;
      }
      continue;
    }

    const envio = await enviar(lead);

    if (envio === "enviado") {
      await deps.loja.marcarEnviada(entrega.id, agora);
      resultado.enviadas++;
      continue;
    }

    if (envio === "desligado") {
      await deps.loja.reagendarSemQueimarTentativa(
        entrega.id,
        new Date(agora.getTime() + ESPERA_DESLIGADO_MS)
      );
      resultado.desligadas++;
      continue;
    }

    const tentativas = entrega.tentativas + 1;
    const definitiva = tentativas >= MAX_TENTATIVAS_MCC;
    const ultimoErro = `MCC não confirmou o recebimento (tentativa ${tentativas} de ${MAX_TENTATIVAS_MCC}).`;
    await deps.loja.registrarFalha(entrega.id, {
      tentativas,
      ultimoErro,
      proximaTentativaEm: definitiva
        ? null
        : new Date(agora.getTime() + esperaAposFalhaMs(tentativas)),
      definitiva,
    });
    if (definitiva) {
      resultado.falhasDefinitivas++;
      await alertar(deps, { ...entrega, tentativas, ultimoErro }, lead);
    } else {
      resultado.reagendadas++;
    }
  }

  return resultado;
}

async function alertar(
  deps: { alertarFalhaDefinitiva?: (e: EntregaMccRegistro, l: LeadParaMcc | null) => Promise<void> },
  entrega: EntregaMccRegistro,
  lead: LeadParaMcc | null
) {
  if (!deps.alertarFalhaDefinitiva) return;
  try {
    await deps.alertarFalhaDefinitiva(entrega, lead);
  } catch (erro) {
    console.error(
      `[mccEntrega] falha ao alertar FALHA_DEFINITIVA da entrega ${entrega.id}`,
      erro instanceof Error ? erro.message : erro
    );
  }
}
