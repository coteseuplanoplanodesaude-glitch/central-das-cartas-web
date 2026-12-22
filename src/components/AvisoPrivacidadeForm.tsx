import Link from "next/link";

/** Aviso exibido junto de todo formulário que coleta dado pessoal (LGPD art. 9). */
export const TEXTO_AVISO_PRIVACIDADE =
  "Ao enviar, você concorda que a Central das Cartas use estes dados para responder ao seu pedido. Veja como tratamos seus dados na Política de privacidade.";

export default function AvisoPrivacidadeForm() {
  return (
    <p className="text-xs text-slate-500">
      Ao enviar, você concorda que a Central das Cartas use estes dados para responder ao seu pedido.
      Veja como tratamos seus dados na{" "}
      <Link href="/privacidade" className="underline">
        Política de privacidade
      </Link>
      .
    </p>
  );
}
