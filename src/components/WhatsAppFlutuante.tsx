"use client";

import { WHATSAPP_NUMERO, temWhatsApp } from "@/lib/config";

// Botão flutuante de WhatsApp (mesmo padrão do Cote Seu Plano). Diferente do
// projeto irmão, o número aqui ainda não foi cadastrado pelo cliente — por
// isso o componente só renderiza quando NEXT_PUBLIC_WHATSAPP_NUMERO existir,
// em vez de expor um número de teste/inventado.
export default function WhatsAppFlutuante() {
  if (!temWhatsApp()) return null;

  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent("Olá! Vim pelo site da Central das Cartas.")}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp (seus dados seguem a Política de privacidade em /privacidade)"
      title="Falar no WhatsApp. Seus dados seguem a nossa Política de privacidade."
      className="fixed bottom-24 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-2xl text-white shadow-lg transition-transform duration-150 hover:-translate-y-0.5 hover:shadow-xl"
    >
      💬
    </a>
  );
}
