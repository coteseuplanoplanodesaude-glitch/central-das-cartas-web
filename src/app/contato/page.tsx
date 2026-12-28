import type { Metadata } from "next";
import { compartilhamento } from "@/lib/compartilhamento";
import Link from "next/link";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import LeadForm from "@/components/LeadForm";
import { EMAIL_CONTATO, SITE_URL, WHATSAPP_NUMERO, temWhatsApp } from "@/lib/config";
import { LABEL_TIPO_INTERESSE, type TipoInteresse } from "@/types/lead";

export const metadata: Metadata = {
  ...compartilhamento("og-consorcio-novo", "Fale com a Central das Cartas", "/contato"),
  title: "Contato",
  description:
    "Fale com a Central das Cartas pelo WhatsApp, e-mail, ou peça uma consultoria especializada: formar consórcio novo, entrar em grupo em andamento ou tirar dúvidas antes de decidir.",
  alternates: {
    canonical: `${SITE_URL}/contato`,
  },
};

// Mapeia o parâmetro amigável da URL (usado nos CTAs de /servicos) para o
// TipoInteresse real do formulário — evita expor os nomes internos do enum
// (FORMAR_CONSORCIO, ENTRAR_GRUPO...) na querystring.
const INTERESSE_PARA_TIPO: Record<string, TipoInteresse> = {
  "formar-consorcio": "FORMAR_CONSORCIO",
  "entrar-grupo": "ENTRAR_GRUPO",
  consultoria: "CONSULTORIA",
};

export default function ContatoPage({
  searchParams,
}: {
  searchParams: { interesse?: string };
}) {
  const semContatoDireto = !temWhatsApp() && !EMAIL_CONTATO;
  const tipoInteresse: TipoInteresse =
    INTERESSE_PARA_TIPO[searchParams.interesse ?? ""] ?? "CONSULTORIA";

  return (
    <Container className="py-16 sm:py-20">
      <Reveal>
        <h1 className="text-3xl font-bold text-primary md:text-4xl">Contato</h1>
        <p className="mt-4 max-w-xl text-slate-600">
          Fale com a gente pelo canal que preferir, ou preencha o formulário
          para pedir uma consultoria especializada — formar um consórcio novo,
          entrar em um grupo em andamento, ou só tirar dúvidas antes de decidir.
        </p>

        <div className="mt-8 grid gap-10 lg:grid-cols-2">
          <div className="grid max-w-md gap-4">
            {temWhatsApp() && (
              <a
                href={`https://wa.me/${WHATSAPP_NUMERO}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-primary hover:shadow-md"
              >
                <span className="block text-sm font-medium text-slate-500">WhatsApp</span>
                <span className="text-lg font-semibold text-primary">{WHATSAPP_NUMERO}</span>
              </a>
            )}

            {EMAIL_CONTATO && (
              <a
                href={`mailto:${EMAIL_CONTATO}`}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-primary hover:shadow-md"
              >
                <span className="block text-sm font-medium text-slate-500">E-mail</span>
                <span className="text-lg font-semibold text-primary">{EMAIL_CONTATO}</span>
              </a>
            )}

            <Link
              href="/comprar"
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-primary hover:shadow-md"
            >
              <span className="block text-sm font-medium text-slate-500">Quero comprar uma carta</span>
              <span className="text-lg font-semibold text-primary">Preencher formulário →</span>
            </Link>

            <Link
              href="/vender"
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-primary hover:shadow-md"
            >
              <span className="block text-sm font-medium text-slate-500">Quero vender minha carta</span>
              <span className="text-lg font-semibold text-primary">Preencher formulário →</span>
            </Link>

            {semContatoDireto && (
              <p className="text-sm text-slate-400">
                WhatsApp e e-mail de contato direto ainda serão cadastrados — por
                enquanto, use um dos formulários.
              </p>
            )}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="font-semibold text-primary">
              {LABEL_TIPO_INTERESSE[tipoInteresse]}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Preencha os dados abaixo e um consultor entra em contato.
            </p>
            <div className="mt-6">
              <LeadForm tipoInteresse={tipoInteresse} />
            </div>
          </div>
        </div>
      </Reveal>
    </Container>
  );
}
