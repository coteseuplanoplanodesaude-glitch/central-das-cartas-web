/**
 * Portão documental de publicação de cartas.
 *
 * Uma carta só pode ir para PUBLICADA depois que um responsável registra,
 * no painel admin, a verificação documental junto à administradora:
 * quem verificou (verificadoPor), quando (verificadoEm — carimbado pelo
 * servidor no registro), a evidência da confirmação (verificacaoEvidencia:
 * referência/URL/descrição) e o protocolo da confirmação
 * (verificacaoReferencia). Campo vazio ou só com espaços conta como
 * faltante. Cartas antigas, com os quatro campos nulos, são "não
 * verificadas" e não publicam até o registro existir.
 *
 * Funções puras (sem banco) de propósito: a Server Action do admin busca a
 * carta e chama `exigirVerificacaoParaPublicar` antes de gravar a
 * transição — e os testes exercem a regra sem precisar de banco.
 */

export interface CartaVerificacao {
  verificadoPor: string | null;
  verificadoEm: Date | null;
  verificacaoEvidencia: string | null;
  verificacaoReferencia: string | null;
}

const ROTULOS_FALTANTES: Array<[keyof CartaVerificacao, string]> = [
  ["verificadoPor", "responsável pela verificação (verificadoPor)"],
  ["verificadoEm", "data da verificação (verificadoEm)"],
  ["verificacaoEvidencia", "evidência da confirmação junto à administradora (verificacaoEvidencia)"],
  ["verificacaoReferencia", "referência/protocolo da confirmação (verificacaoReferencia)"],
];

function textoPreenchido(valor: string | null): boolean {
  return typeof valor === "string" && valor.trim().length > 0;
}

function dataPreenchida(valor: Date | null): boolean {
  return valor instanceof Date && !Number.isNaN(valor.getTime());
}

/** Rótulos do que falta para a carta contar como verificada ([] = completa). */
export function camposFaltantesVerificacao(carta: CartaVerificacao): string[] {
  const preenchido: Record<keyof CartaVerificacao, boolean> = {
    verificadoPor: textoPreenchido(carta.verificadoPor),
    verificadoEm: dataPreenchida(carta.verificadoEm),
    verificacaoEvidencia: textoPreenchido(carta.verificacaoEvidencia),
    verificacaoReferencia: textoPreenchido(carta.verificacaoReferencia),
  };
  return ROTULOS_FALTANTES.filter(([campo]) => !preenchido[campo]).map(([, rotulo]) => rotulo);
}

/** true quando os quatro campos da verificação estão preenchidos. */
export function cartaVerificada(carta: CartaVerificacao): boolean {
  return camposFaltantesVerificacao(carta).length === 0;
}

/**
 * Trava da transição para PUBLICADA: sem a verificação completa, lança
 * Error nomeando exatamente o que falta. Qualquer outro status de destino
 * (RASCUNHO, EM_NEGOCIACAO, VENDIDA, REMOVIDA) passa sem exigência.
 */
export function exigirVerificacaoParaPublicar(carta: CartaVerificacao, novoStatus: string): void {
  if (novoStatus !== "PUBLICADA") return;
  const faltantes = camposFaltantesVerificacao(carta);
  if (faltantes.length > 0) {
    throw new Error(
      "Publicação recusada: falta a verificação documental completa junto à administradora. " +
        `Falta(m): ${faltantes.join("; ")}. ` +
        "Registre a verificação no painel de cartas antes de publicar."
    );
  }
}
