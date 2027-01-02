/**
 * Guarda de privacidade do texto livre público.
 *
 * A `descricao` da carta é texto livre montado a partir dos dados do
 * vendedor e aparece PUBLICAMENTE na vitrine quando a carta está
 * PUBLICADA. Telefone, CPF e e-mail do vendedor têm campos próprios no
 * cadastro (nunca expostos pela vitrine) — se um deles aparecer dentro
 * da descrição, a carta não pode ir ao ar.
 *
 * A detecção é deliberadamente conservadora: regex simples e falsos
 * positivos aceitáveis a favor da privacidade. Na dúvida, bloqueia a
 * publicação e orienta a remover o dado do texto.
 */

export interface DeteccaoDadoPessoal {
  tipo: string;
  trecho: string;
}

const PADROES: Array<{ tipo: string; regex: RegExp }> = [
  // E-mail comum: algo@algo.dominio
  { tipo: "e-mail", regex: /[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/ },
  // CPF no formato 000.000.000-00
  { tipo: "CPF", regex: /\b\d{3}\.\d{3}\.\d{3}-\d{2}\b/ },
  // 11 dígitos seguidos: CPF sem formatação ou celular com DDD colado
  { tipo: "CPF ou telefone (sequência de 11 dígitos)", regex: /\b\d{11}\b/ },
  // Telefone com DDD: "(11) 98765-4321", "11 98765 4321", "11 3456-7890"
  { tipo: "telefone", regex: /\(?\d{2}\)?[\s.\-]?\d{4,5}[\s.\-]?\d{4}/ },
];

export function detectarDadosPessoais(texto: string | null | undefined): DeteccaoDadoPessoal[] {
  if (!texto) return [];
  const deteccoes: DeteccaoDadoPessoal[] = [];
  for (const { tipo, regex } of PADROES) {
    const encontrado = texto.match(regex);
    if (encontrado) deteccoes.push({ tipo, trecho: encontrado[0] });
  }
  return deteccoes;
}

export function mensagemBloqueioPublicacao(deteccoes: DeteccaoDadoPessoal[]): string {
  const tipos = Array.from(new Set(deteccoes.map((d) => d.tipo))).join(", ");
  return (
    `Publicação bloqueada: a descrição da carta contém dado pessoal (${tipos}). ` +
    "Telefone, CPF e e-mail do vendedor não podem aparecer no texto público da vitrine — " +
    "remova o dado da descrição e tente publicar de novo."
  );
}

/**
 * Lança Error com o motivo quando a descrição não pode ir ao ar.
 * Usado no caminho de publicação do admin (transição para PUBLICADA).
 */
export function garantirDescricaoPublicavel(descricao: string | null | undefined): void {
  const deteccoes = detectarDadosPessoais(descricao);
  if (deteccoes.length > 0) {
    throw new Error(mensagemBloqueioPublicacao(deteccoes));
  }
}
