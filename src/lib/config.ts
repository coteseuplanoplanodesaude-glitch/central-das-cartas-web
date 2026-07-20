// Dados de contato reais da empresa — ainda não fornecidos pelo cliente.
// Propositalmente lidos de variável de ambiente (nunca hardcoded/inventado):
// enquanto NEXT_PUBLIC_WHATSAPP_NUMERO/EMAIL não existirem no .env, os
// componentes que dependem deles ficam ocultos em vez de mostrar dado falso.
// Ver ROADMAP.md, seção "O que depende de você".
export const WHATSAPP_NUMERO = process.env.NEXT_PUBLIC_WHATSAPP_NUMERO ?? "";
export const EMAIL_CONTATO = process.env.NEXT_PUBLIC_EMAIL_CONTATO ?? "";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://centraldascartas.com";

export function temWhatsApp() {
  return WHATSAPP_NUMERO.length > 0;
}
