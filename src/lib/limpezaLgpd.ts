/**
 * Limpeza de retenção LGPD — núcleo testável da rota
 * /api/cron/limpeza-lgpd (a rota cuida só da autenticação por CRON_SECRET
 * e de traduzir o resultado para JSON; a regra vive aqui).
 *
 * Modo de simulação (dry-run): com CENTRAL_LGPD_DRY_RUN=true no ambiente,
 * a limpeza executa TODA a seleção dos leads vencidos e devolve o
 * relatório do que SERIA excluído (total, por status e por faixa de
 * meses desde a última atualização) — sem excluir nada. Serve para
 * validar o efeito da rotina antes de ligar a exclusão real (ex.: na
 * janela de publicação). Sem a variável, ou com qualquer valor diferente
 * de "true", o comportamento é o de sempre: exclui de verdade e devolve
 * { leadsRemovidos, limiteMeses }.
 *
 * Regra de retenção (mesma de antes): apaga lead com status diferente de
 * FECHADO e sem atualização há mais de LIMITE_MESES_LGPD meses. Lead
 * FECHADO nunca entra na seleção, em nenhum dos dois modos.
 */

export const LIMITE_MESES_LGPD = 24;

export interface FiltroLeadsVencidos {
  status: { not: "FECHADO" };
  atualizadoEm: { lt: Date };
}

export function filtroLeadsVencidos(limite: Date): FiltroLeadsVencidos {
  return { status: { not: "FECHADO" }, atualizadoEm: { lt: limite } };
}

export function dataLimiteLimpeza(agora: Date): Date {
  const limite = new Date(agora);
  limite.setMonth(limite.getMonth() - LIMITE_MESES_LGPD);
  return limite;
}

export function modoSimulacaoLimpeza(env: Record<string, string | undefined>): boolean {
  return env.CENTRAL_LGPD_DRY_RUN === "true";
}

export interface LeadVencidoResumo {
  status: string;
  atualizadoEm: Date;
}

export interface RelatorioSimulacaoLimpeza {
  simulacao: true;
  leadsQueSeriamRemovidos: number;
  porStatus: Record<string, number>;
  porFaixaMeses: Record<string, number>;
  limiteMeses: number;
}

export interface ResultadoLimpezaReal {
  simulacao: false;
  leadsRemovidos: number;
  limiteMeses: number;
}

export type ResultadoLimpeza = RelatorioSimulacaoLimpeza | ResultadoLimpezaReal;

interface OperacoesLimpeza {
  buscarVencidos: (where: FiltroLeadsVencidos) => Promise<LeadVencidoResumo[]>;
  excluirVencidos: (where: FiltroLeadsVencidos) => Promise<{ count: number }>;
}

function faixaMeses(atualizadoEm: Date, agora: Date): string {
  const meses = (agora.getTime() - atualizadoEm.getTime()) / (1000 * 60 * 60 * 24 * 30.4375);
  if (meses < 36) return "24-35";
  if (meses < 48) return "36-47";
  return "48+";
}

export function resumirSimulacao(
  leads: LeadVencidoResumo[],
  agora: Date
): { leadsQueSeriamRemovidos: number; porStatus: Record<string, number>; porFaixaMeses: Record<string, number> } {
  const porStatus: Record<string, number> = {};
  const porFaixaMeses: Record<string, number> = {};
  for (const lead of leads) {
    porStatus[lead.status] = (porStatus[lead.status] ?? 0) + 1;
    const faixa = faixaMeses(lead.atualizadoEm, agora);
    porFaixaMeses[faixa] = (porFaixaMeses[faixa] ?? 0) + 1;
  }
  return { leadsQueSeriamRemovidos: leads.length, porStatus, porFaixaMeses };
}

export async function executarLimpezaLgpd(
  operacoes: OperacoesLimpeza,
  env: Record<string, string | undefined>,
  agora: Date = new Date()
): Promise<ResultadoLimpeza> {
  const where = filtroLeadsVencidos(dataLimiteLimpeza(agora));

  if (modoSimulacaoLimpeza(env)) {
    const vencidos = await operacoes.buscarVencidos(where);
    return { simulacao: true, ...resumirSimulacao(vencidos, agora), limiteMeses: LIMITE_MESES_LGPD };
  }

  const resultado = await operacoes.excluirVencidos(where);
  return { simulacao: false, leadsRemovidos: resultado.count, limiteMeses: LIMITE_MESES_LGPD };
}
