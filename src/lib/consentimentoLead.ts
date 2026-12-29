/**
 * Regras de consentimento e de repetição do formulário de leads (LGPD).
 * Funções puras, sem banco, para a rota e para os testes.
 */
// Muda sempre que o texto de /privacidade muda. 29/12/2026: controlador definido (MELHOR CORRETORA DE SEGUROS LTDA).
export const VERSAO_POLITICA = "2026-12-29";
export const JANELA_DUPLICADO_MS = 24 * 60 * 60 * 1000;

/** Só um `true` de verdade vale como aceite: nada de "on", 1 ou ausente. */
export function temConsentimento(body: { consentimento?: unknown }): boolean {
  return body.consentimento === true;
}

/** Banco obrigatório: sem DATABASE_URL a rota responde 503 e não notifica ninguém. */
export function bancoConfigurado(env: NodeJS.ProcessEnv = process.env): boolean {
  return Boolean(env.DATABASE_URL && env.DATABASE_URL.trim());
}

/** Início da janela em que um novo envio do mesmo contato e interesse conta como repetido. */
export function inicioJanelaDuplicado(agora: Date = new Date()): Date {
  return new Date(agora.getTime() - JANELA_DUPLICADO_MS);
}

/**
 * Versão da política que o servidor grava (parecer A5 do Opus 02, MCC #420 8163601682, correção 1).
 * Quem decide é o servidor: o texto vigente é VERSAO_POLITICA. Se o navegador declara outra versão,
 * a pessoa aceitou um texto que já não é o publicado, e o envio é recusado (`null`) em vez de gravado.
 */
export function versaoAceita(body: { consentimentoVersao?: unknown }): string | null {
  const declarada = body.consentimentoVersao;
  if (declarada === undefined || declarada === VERSAO_POLITICA) return VERSAO_POLITICA;
  return null;
}

/**
 * Chaves da trava contra envios simultâneos (correção 2). A conferência de repetido e a gravação rodam na
 * mesma transação, sob uma trava por contato e interesse; duas requisições ao mesmo tempo esperam uma pela
 * outra, e a segunda encontra o lead da primeira. As chaves espelham a busca de repetido (e-mail OU telefone),
 * em ordem fixa para duas requisições nunca travarem em ordem trocada.
 */
export function chavesTravaLead(tipoInteresse: string, email: string, telefone: string): string[] {
  return Array.from(new Set([`lead:${tipoInteresse}:email:${email}`, `lead:${tipoInteresse}:telefone:${telefone}`])).sort();
}
