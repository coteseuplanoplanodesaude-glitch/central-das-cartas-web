/**
 * Regras de consentimento e de repetição do formulário de leads (LGPD).
 * Funções puras, sem banco, para a rota e para os testes.
 */
export const VERSAO_POLITICA = "2026-12-28";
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
