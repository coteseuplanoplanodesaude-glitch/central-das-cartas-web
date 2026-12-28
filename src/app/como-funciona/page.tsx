import type { Metadata } from "next";
import { compartilhamento } from "@/lib/compartilhamento";
import Link from "next/link";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import IconeBadge from "@/components/IconeBadge";
import { COMO_FUNCIONA, DIFERENCIAIS } from "@/lib/marketplaceInfo";
import { getAllTiposConsorcio } from "@/lib/tiposConsorcio";
import { SITE_URL } from "@/lib/config";

export const metadata: Metadata = {
  ...compartilhamento("og-guia", "Como funciona a Central das Cartas", "/como-funciona"),
  title: "Como funciona",
  description:
    "Entenda como funciona a consultoria da Central das Cartas: da análise do seu objetivo até a formalização com a administradora.",
  alternates: {
    canonical: `${SITE_URL}/como-funciona`,
  },
};

export default function ComoFuncionaPage() {
  const tipos = getAllTiposConsorcio();

  return (
    <Container className="py-16 sm:py-20">
      <Reveal>
        <h1 className="text-3xl font-bold text-primary md:text-4xl">Como funciona</h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-600">
          A Central das Cartas é uma consultoria especializada em consórcios.
          Além de conectar quem quer comprar e quem quer vender uma carta
          contemplada, ajudamos quem quer formar um consórcio novo ou entrar
          em um grupo já em andamento — sempre com curadoria da oferta e
          acompanhamento de um consultor do primeiro contato até a
          formalização.{" "}
          <Link href="/servicos" className="font-semibold text-primary underline underline-offset-2">
            Veja todos os serviços
          </Link>
          .
        </p>
        <p className="mt-4 max-w-2xl text-slate-600">
          A Central das Cartas não é administradora de consórcio: a
          formalização — seja de uma cessão de cota, seja da entrada em um
          grupo — é sempre feita junto à administradora responsável por
          aquele consórcio, seguindo as regras dela.
        </p>
      </Reveal>

      <Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {COMO_FUNCIONA.map((etapa, i) => (
            <div
              key={etapa.titulo}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-gradient text-lg font-bold text-white">
                {i + 1}
              </span>
              <h3 className="mt-3 font-semibold text-primary">{etapa.titulo}</h3>
              <p className="mt-2 text-sm text-slate-600">{etapa.desc}</p>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal>
        <div className="mt-16 border-t border-slate-200 pt-10">
          <h2 className="text-2xl font-bold text-primary md:text-3xl">Tipos de consórcio</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {tipos.map((tipo) => (
              <Link
                key={tipo.slug}
                href={`/tipos/${tipo.slug}`}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-primary hover:shadow-md"
              >
                <h3 className="text-xl font-semibold text-primary">{tipo.nome}</h3>
                <p className="mt-2 text-slate-600">{tipo.resumo}</p>
              </Link>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal>
        <div className="mt-16 border-t border-slate-200 pt-10">
          <h2 className="text-2xl font-bold text-primary md:text-3xl">Por que a Central das Cartas</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {DIFERENCIAIS.map((item) => (
              <div
                key={item.titulo}
                className="rounded-2xl border border-slate-200 p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <IconeBadge icone={item.icone} />
                <h3 className="mt-3 font-semibold text-primary">{item.titulo}</h3>
                <p className="mt-2 text-slate-600">{item.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </Container>
  );
}
