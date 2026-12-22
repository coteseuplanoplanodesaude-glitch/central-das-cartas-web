"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { EVENTO_COOKIES, lerEscolhaCookies } from "./AvisoCookies";

/**
 * Carrega o Google Analytics 4 (gtag.js) somente se NEXT_PUBLIC_GA4_ID
 * estiver configurado no .env — mesmo padrão do Cote Seu Plano. Sem o ID,
 * não injeta nenhum script, então o site funciona normalmente em dev/preview
 * sem GA4 configurado.
 *
 * KPIs que passam a ser medidos automaticamente pelo GA4:
 * - Page views / sessões / origem de tráfego (utm_source, utm_campaign)
 * - Taxa de conversão do funil de comprar/vender (evento "generate_lead"
 *   disparado em src/components/LeadForm.tsx)
 */
export default function GoogleAnalytics() {
  const gaId = process.env.NEXT_PUBLIC_GA4_ID;
  const [aceito, setAceito] = useState(false);

  // LGPD: o gtag.js só entra depois do aceite no aviso de cookies.
  useEffect(() => {
    const atualizar = () => setAceito(lerEscolhaCookies() === "aceito");
    atualizar();
    window.addEventListener(EVENTO_COOKIES, atualizar);
    return () => window.removeEventListener(EVENTO_COOKIES, atualizar);
  }, []);

  if (!gaId || !aceito) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${gaId}', { send_page_view: true });
        `}
      </Script>
    </>
  );
}

/**
 * Helper para disparar eventos de conversão do lado do cliente.
 * Não faz nada se o GA4 não estiver carregado (gtag indefinido) — seguro
 * chamar mesmo em dev/local sem NEXT_PUBLIC_GA4_ID.
 */
export function trackEvent(eventName: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  const w = window as typeof window & { gtag?: (...args: unknown[]) => void };
  w.gtag?.("event", eventName, params);
}
