/**
 * Atribuição automática de consultor na criação do lead.
 *
 * Sem isto, o lead nascia sempre com consultorId vazio e a distribuição era
 * só a fila por score do painel (/admin/leads): nenhum consultor era
 * avisado como responsável direto pelo lead.
 *
 * Desenho fail-soft, mesmo espírito do restante do projeto: quem manda é a
 * variável CENTRAL_CONSULTOR_PADRAO_ID (o `id` de um registro da tabela
 * Consultor). Sem a variável, com o id inexistente ou com o consultor
 * inativo, o lead nasce SEM atribuição, exatamente como antes — a
 * configuração nunca derruba a criação do lead.
 */

export function consultorPadraoId(
  env: Record<string, string | undefined> = process.env,
): string | null {
  const id = env.CENTRAL_CONSULTOR_PADRAO_ID?.trim();
  return id ? id : null;
}

export interface ConsultorResumo {
  id: string;
  ativo: boolean;
}

/**
 * Resolve o consultorId que entra no `lead.create`: devolve o id só quando
 * há configuração, o consultor existe e está ativo; em qualquer outro caso
 * devolve null (lead sem atribuição). `buscar` é injetado para a rota passar
 * o client da transação e o teste passar um dublê.
 */
export async function resolverConsultorPadrao(
  env: Record<string, string | undefined> = process.env,
  buscar: (id: string) => Promise<ConsultorResumo | null>,
): Promise<string | null> {
  const id = consultorPadraoId(env);
  if (!id) return null;
  const consultor = await buscar(id);
  if (!consultor || !consultor.ativo) return null;
  return consultor.id;
}
