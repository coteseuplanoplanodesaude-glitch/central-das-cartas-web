import Link from "next/link";

/** Aceite obrigatório junto de todo formulário que coleta dado pessoal (LGPD art. 7º e 9º). */
export { TEXTO_AVISO_PRIVACIDADE } from "@/lib/avisoPrivacidade";

export default function AvisoPrivacidadeForm() {
  return (
    <label className="flex items-start gap-2 text-xs text-slate-600">
      <input type="checkbox" name="consentimento" required className="mt-0.5" />
      <span>
        Li a{" "}
        <Link href="/privacidade" className="underline">
          Política de privacidade
        </Link>{" "}
        e autorizo a Central das Cartas a usar estes dados para responder ao meu pedido.
      </span>
    </label>
  );
}
