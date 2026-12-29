"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export const CHAVE_COOKIES = "cc_cookies_v1";
export const EVENTO_COOKIES = "cc-cookies-alterado";

export function lerEscolhaCookies(): "aceito" | "recusado" | null {
  if (typeof window === "undefined") return null;
  const v = window.localStorage.getItem(CHAVE_COOKIES);
  return v === "aceito" || v === "recusado" ? v : null;
}

/** Aviso de cookies: o Google Analytics só carrega depois do aceite. */
export default function AvisoCookies() {
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    setAberto(lerEscolhaCookies() === null);
    const reabrir = () => setAberto(true);
    window.addEventListener("cc-cookies-reabrir", reabrir);
    return () => window.removeEventListener("cc-cookies-reabrir", reabrir);
  }, []);

  function escolher(valor: "aceito" | "recusado") {
    window.localStorage.setItem(CHAVE_COOKIES, valor);
    window.dispatchEvent(new Event(EVENTO_COOKIES));
    setAberto(false);
  }

  if (!aberto) return null;
  return (
    <div role="dialog" aria-label="Aviso de cookies" className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white p-4 shadow-lg">
      <div className="mx-auto flex max-w-4xl flex-col gap-3 text-sm text-slate-700 sm:flex-row sm:items-center">
        <p className="flex-1">
          Usamos cookies de medição (Google Analytics) só com o seu aceite.{" "}
          <Link href="/privacidade" className="underline">Saiba mais</Link>.
        </p>
        <div className="flex gap-2">
          <button type="button" onClick={() => escolher("recusado")} className="rounded-md border border-slate-300 px-4 py-2">
            Recusar
          </button>
          <button type="button" onClick={() => escolher("aceito")} className="rounded-md bg-primary px-4 py-2 font-semibold text-white">
            Aceitar
          </button>
        </div>
      </div>
    </div>
  );
}
