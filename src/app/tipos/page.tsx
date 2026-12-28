import type { Metadata } from "next";
import { compartilhamento } from "@/lib/compartilhamento";
import Link from "next/link";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import { getAllTiposConsorcio } from "@/lib/tiposConsorcio";
import { SITE_URL } from "@/lib/config";

export const metadata: Metadata = {
  ...compartilhamento("og-consorcio-novo", "Consórcio de imóvel, automóvel e pesados", "/tipos"),
  title: "Tipos de consórcio",
  description: "Cartas contempladas de imóvel, veículo, moto e serviços.",
  alternates: {
    canonical: `${SITE_URL}/tipos`,
  },
};

export default function TiposPage() {
  const tipos = getAllTiposConsorcio();

  return (
    <Container className="py-16 sm:py-20">
      <Reveal>
        <h1 className="text-3xl font-bold text-primary md:text-4xl">Tipos de consórcio</h1>
        <p className="mt-2 text-slate-600">
          Escolha o tipo de consórcio e veja o que considerar antes de comprar ou vender uma carta.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {tipos.map((tipo) => (
            <Link
              key={tipo.slug}
              href={`/tipos/${tipo.slug}`}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-primary hover:shadow-md"
            >
              <h2 className="text-xl font-semibold text-primary">{tipo.nome}</h2>
              <p className="mt-2 text-slate-600">{tipo.resumo}</p>
            </Link>
          ))}
        </div>
      </Reveal>
    </Container>
  );
}
