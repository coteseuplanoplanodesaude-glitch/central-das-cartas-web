"use client";

/** Reabre o aviso de cookies para a pessoa mudar a escolha. */
export default function PreferenciasCookies() {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event("cc-cookies-reabrir"))} className="hover:underline">
      Preferências de cookies
    </button>
  );
}
