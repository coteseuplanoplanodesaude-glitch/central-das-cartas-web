import type { ResultadoEnvioFollowUp } from "./notifications";

/**
 * Núcleo do cron de follow-up (src/app/api/cron/follow-up/route.ts),
 * separado da rota pra ser testável sem banco nem Next: a rota entra com
 * as dependências reais (notificar pelo Resend, reivindicar no Prisma) e
 * os testes entram com dublês.
 *
 * Regra central: followUpEnviadoEm só FICA marcado quando a notificação
 * foi EFETIVAMENTE enviada. Lead pulado (sem configuração, Resend
 * recusou, erro de rede) tem a marcação desfeita — elegível ao próximo
 * ciclo — e aparece em lembretesPulados com o motivo.
 *
 * Concorrência: duas invocações simultâneas do cron podem selecionar o
 * mesmo lead parado (a seleção e o envio não são atômicos). Antes de
 * notificar, o núcleo REIVINDICA o lead: a dependência `reivindicar` é
 * um updateMany condicional (where followUpEnviadoEm null → grava o
 * carimbo) e só quem vence a corrida (count = 1) envia. Escolha de
 * desenho: a reivindicação REUSA o próprio followUpEnviadoEm como
 * carimbo, sem campo novo — se o envio é efetivo, a reivindicação É a
 * marcação definitiva; se falha ou é pulado, `desfazerReivindicacao`
 * volta o campo a null (só a marca que esta execução fez) e o lead
 * segue elegível. Quem perde a corrida não envia nem conta como
 * enviado; aparece em lembretesPulados com o motivo da corrida.
 */

export interface LeadParadoFollowUp {
  id: string;
  nome: string;
  telefone: string;
  email: string;
  tipoInteresse: string;
  tipoConsorcio: string | null;
  criadoEm: Date;
}

export interface LembretePulado {
  leadId: string;
  motivo: string;
}

export interface ResumoFollowUp {
  verificados: number;
  lembretesEnviados: number;
  lembretesPulados: LembretePulado[];
}

interface DependenciasFollowUp {
  notificar: (
    lead: LeadParadoFollowUp & { minutosParado: number }
  ) => Promise<ResultadoEnvioFollowUp>;
  /** Reivindica o lead atomicamente; true = esta execução venceu a corrida. */
  reivindicar: (leadId: string) => Promise<boolean>;
  /** Desfaz a reivindicação desta execução (o envio falhou ou foi pulado). */
  desfazerReivindicacao: (leadId: string) => Promise<void>;
  agora?: () => number;
}

export async function processarFollowUps(
  leadsParados: LeadParadoFollowUp[],
  deps: DependenciasFollowUp
): Promise<ResumoFollowUp> {
  const agora = deps.agora ?? Date.now;
  let enviados = 0;
  const pulados: LembretePulado[] = [];

  for (const lead of leadsParados) {
    const minutosParado = Math.round((agora() - lead.criadoEm.getTime()) / 60000);

    // Reivindicação ANTES do envio: quem perde a corrida nem tenta
    // notificar — é isso que impede a notificação duplicada quando duas
    // invocações do cron enxergam o mesmo lead ao mesmo tempo.
    const reivindicou = await deps.reivindicar(lead.id);
    if (!reivindicou) {
      pulados.push({
        leadId: lead.id,
        motivo: "já reivindicado por outra execução simultânea do cron",
      });
      continue;
    }

    // Sequencial de propósito (não Promise.all): evita estourar rate limit
    // do Resend se um dia houver muitos leads parados de uma vez.
    let resultado: ResultadoEnvioFollowUp;
    try {
      resultado = await deps.notificar({ ...lead, minutosParado });
    } catch (erro) {
      await deps.desfazerReivindicacao(lead.id);
      pulados.push({
        leadId: lead.id,
        motivo: `erro inesperado ao notificar: ${erro instanceof Error ? erro.message : String(erro)}`,
      });
      continue;
    }

    if (!resultado.enviado) {
      // Envio falho ou pulado: desfaz a reivindicação pra ela não virar
      // marcação — o lead volta a ser elegível no próximo ciclo.
      await deps.desfazerReivindicacao(lead.id);
      pulados.push({ leadId: lead.id, motivo: resultado.motivo });
      continue;
    }

    // Envio efetivo: a reivindicação permanece — ela já é o
    // followUpEnviadoEm definitivo, nada mais a gravar.
    enviados++;
  }

  return {
    verificados: leadsParados.length,
    lembretesEnviados: enviados,
    lembretesPulados: pulados,
  };
}
