// Dados de contato reais da empresa — ainda não fornecidos pelo cliente.
// Propositalmente lidos de variável de ambiente (nunca hardcoded/inventado):
// enquanto NEXT_PUBLIC_WHATSAPP_NUMERO/EMAIL não existirem no .env, os
// componentes que dependem deles ficam ocultos em vez de mostrar dado falso.
// Ver ROADMAP.md, seção "O que depende de você".
export const WHATSAPP_NUMERO = process.env.NEXT_PUBLIC_WHATSAPP_NUMERO ?? "";
export const EMAIL_CONTATO = process.env.NEXT_PUBLIC_EMAIL_CONTATO ?? "";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.centraldascartas.com";

// Confirmado pelo cliente (21/07/2026): a Central das Cartas faz parte do
// grupo Melhor Seguros. O link @moreiraseguros enviado antes não era o
// perfil certo (cliente confirmou e pediu para retirar) — enquanto
// NEXT_PUBLIC_INSTAGRAM_MELHORSEGUROS não existir no .env, o link fica
// oculto no rodapé em vez de apontar pro perfil errado.
export const INSTAGRAM_MELHORSEGUROS = process.env.NEXT_PUBLIC_INSTAGRAM_MELHORSEGUROS ?? "";

export function temWhatsApp() {
  return WHATSAPP_NUMERO.length > 0;
}

export function temInstagramMelhorseguros() {
  return INSTAGRAM_MELHORSEGUROS.length > 0;
}

// CNPJ informado pelo cliente em 21/07/2026 — dígito verificador conferido
// manualmente contra o algoritmo oficial antes de publicar (a primeira
// tentativa enviada tinha um dígito errado e foi corrigida pelo cliente).
export const CNPJ = "24.345.644/0001-80";
