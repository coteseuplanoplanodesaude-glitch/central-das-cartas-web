import type { Metadata } from "next";
import { compartilhamento } from "@/lib/compartilhamento";
import Link from "next/link";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import LeadForm from "@/components/LeadForm";
import { SITE_URL } from "@/lib/config";

export const metadata: Metadata = {
  ...compartilhamento("og-comprar", "Carta contemplada com crédito já liberado", "/comprar"),
  title: "Comprar carta de consórcio",
  description:
    "Diga o que você procura e receba opções de cartas de consórcio contempladas, com curadoria e acompanhamento de um consultor.",
  alternates: {
    canonical: `${SITE_URL}/comprar`,
  },
};

export default function ComprarPage() {
  return (
    <div className="relative overflow-hidden">
      <Container className="relative py-16 sm:py-20">
        <Reveal>
          <div className="mx-auto max-w-2xl">
            <h1 className="text-center text-3xl font-bold text-primary md:text-4xl">
              Encontre a carta certa para você
            </h1>
            <p className="mt-3 text-center text-slate-600">
              Preencha os dados abaixo. Um consultor entrará em contato — meta da
              Fase 1: em até 15 minutos, em horário comercial.
            </p>
            <p className="mt-2 text-center text-sm text-slate-500">
              Prefere já ver as cartas disponíveis?{" "}
              <Link href="/vitrine" className="font-semibold text-primary underline underline-offset-2">
                Veja a vitrine de cartas
              </Link>
              .
            </p>
            <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <LeadForm tipoInteresse="COMPRAR" />
            </div>
          </div>
        </Reveal>
      </Container>
    </div>
  );
}
