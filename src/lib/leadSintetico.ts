import type { Prisma } from "@prisma/client";

/**
 * Leads sintéticos (teste/homologação) — convenção de origem.
 *
 * Todo lead criado por ensaio, prova ou automação de teste nasce com a
 * `origem` começando por "teste-" (ex.: "teste-homologacao-0201",
 * "teste-integracao-central-mcc"). É essa a marca que separa o sintético
 * do lead real em todo o sistema:
 *
 * - o cron de follow-up NÃO seleciona lead sintético (registro de ensaio
 *   não gera notificação real nem entra na fila de lembretes);
 * - o painel admin exibe o selo "TESTE" nesses leads.
 *
 * Lead sem origem (null) ou com origem comum (ex.: "google", "vitrine")
 * NÃO é sintético e segue o fluxo normal.
 */

export const PREFIXO_ORIGEM_SINTETICA = "teste-";

export function ehOrigemSintetica(origem: string | null | undefined): boolean {
  return typeof origem === "string" && origem.startsWith(PREFIXO_ORIGEM_SINTETICA);
}

/**
 * Fragmento de filtro Prisma que mantém só os leads reais, para compor o
 * `where` de seleções que não podem enxergar sintéticos.
 *
 * O ramo `origem: null` é explícito de propósito: a negação de
 * `startsWith` não cobre NULL no banco (NULL não é "verdadeiro" nem
 * "falso" na comparação) — sem esse ramo, lead sem origem cairia fora da
 * seleção por acidente.
 */
export const FILTRO_LEADS_NAO_SINTETICOS: Prisma.LeadWhereInput = {
  OR: [{ origem: null }, { NOT: { origem: { startsWith: PREFIXO_ORIGEM_SINTETICA } } }],
};
