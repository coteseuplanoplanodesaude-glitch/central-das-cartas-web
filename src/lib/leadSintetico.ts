// Identificação persistente de leads sintéticos (teste/homologação).
//
// Critério: o isolamento NÃO pode depender do texto da origem. A origem
// "teste-..." é apenas o SINAL DE ENTRADA na criação — ela grava a flag
// `sintetico` no banco, e é a flag gravada que os consumidores consultam
// (cron de follow-up, métricas e selo do admin). Um lead flagado continua
// isolado mesmo se a origem for editada depois, e o admin pode marcar ou
// desmarcar qualquer lead manualmente (controle autorizado, actions.ts).

export const PREFIXO_ORIGEM_TESTE = "teste-";

/** Sinal de entrada: a origem segue a convenção de teste? */
export function ehOrigemDeTeste(origem: string | null | undefined): boolean {
  return (
    typeof origem === "string" &&
    origem.trim().toLowerCase().startsWith(PREFIXO_ORIGEM_TESTE)
  );
}

/**
 * Trecho de `data` da criação do lead: grava a flag persistente a partir do
 * sinal da origem. É a única leitura do prefixo em todo o sistema — depois
 * da gravação, ninguém mais olha para o texto da origem.
 */
export function dadosSinteticoNaCriacao(origem: string | null | undefined): { sintetico: boolean } {
  return { sintetico: ehOrigemDeTeste(origem) };
}

/**
 * Condição de seleção do cron de follow-up: só leads REAIS entram
 * (status NOVO, parados além do limite, sem lembrete ainda). A exclusão é
 * pela flag gravada — lead sintético é ignorado mesmo sem prefixo na origem.
 */
export function condicaoSelecaoFollowUp(limite: Date) {
  return {
    status: "NOVO" as const,
    followUpEnviadoEm: null,
    criadoEm: { lt: limite },
    sintetico: false,
  };
}

export interface DepsAlternarSintetico {
  buscar: (id: string) => Promise<{ id: string; sintetico: boolean } | null>;
  atualizar: (id: string, sintetico: boolean) => Promise<unknown>;
}

/**
 * Núcleo da ação do admin "marcar/desmarcar sintético" (deps injetadas,
 * mesmo padrão de mccLead.ts/followUp.ts — a server action só liga o
 * prisma e o revalidate). Devolve o novo estado, ou null se o lead não existe
 * (nesse caso nada é atualizado).
 */
export async function alternarSinteticoLead(
  id: string,
  deps: DepsAlternarSintetico
): Promise<{ id: string; sintetico: boolean } | null> {
  const lead = await deps.buscar(id);
  if (!lead) return null;
  const novoValor = !lead.sintetico;
  await deps.atualizar(id, novoValor);
  return { id, sintetico: novoValor };
}
