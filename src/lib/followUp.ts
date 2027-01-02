import type { ResultadoEnvioFollowUp } from "./notifications";

/**
 * Núcleo do cron de follow-up (src/app/api/cron/follow-up/route.ts),
 * separado da rota pra ser testável sem banco nem Next: a rota entra com
 * as dependências reais (notificar pelo Resend, marcar no Prisma) e os
 * testes entram com dublês.
 *
 * Regra central: followUpEnviadoEm só é marcado quando a notificação foi
 * EFETIVAMENTE enviada. Lead pulado (sem configuração, Resend recusou,
 * erro de rede) continua com followUpEnviadoEm null — elegível ao próximo
 * ciclo — e aparece em lembretesPulados com o motivo.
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
  marcarEnviado: (leadId: string) => Promise<void>;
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

    // Sequencial de propósito (não Promise.all): evita estourar rate limit
    // do Resend se um dia houver muitos leads parados de uma vez.
    const resultado = await deps.notificar({ ...lead, minutosParado });

    if (!resultado.enviado) {
      pulados.push({ leadId: lead.id, motivo: resultado.motivo });
      continue;
    }

    await deps.marcarEnviado(lead.id);
    enviados++;
  }

  return {
    verificados: leadsParados.length,
    lembretesEnviados: enviados,
    lembretesPulados: pulados,
  };
}
