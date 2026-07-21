import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import IconeBadge from "@/components/IconeBadge";
import { DIFERENCIAIS, PRODUTOS_SERVICOS } from "@/lib/marketplaceInfo";
import { SITE_URL } from "@/lib/config";

export const metadata: Metadata = {
  title: "Nossos produtos e serviços",
  description:
    "Consultoria especializada em consórcios: aquisição de cartas, venda de cartas contempladas e em andamento, formação de novos consórcios, entrada em grupos em andamento e consultoria personalizada.",
  alternates: {
    canonical: `${SITE_URL}/servicos`,
  },
};

// ItemList de Service — cada produto é uma oferta de intermediação/consultoria,
// não um bem físico à venda (mesmo raciocínio já documentado em
// /tipos/[tipo] sobre por que "Service" e não "Product").
const servicosJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: PRODUTOS_SERVICOS.map((produto, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Service",
      name: produto.titulo,
      description: produto.descricao,
      url: `${SITE_URL}/servicos#${produto.slug}`,
      provider: {
        "@type": "Organization",
        name: "Central das Cartas",
      },
    },
  })),
};

export default function ServicosPage() {
  return (
    <Container className="py-16 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicosJsonLd) }}
      />

      <Reveal>
        <p className="text-sm font-semibold uppercase tracking-wide text-primary">
          Nossos produtos e serviços
        </p>
        <h1 className="mt-2 text-3xl font-bold text-primary md:text-4xl">
          Uma consultoria completa em consórcios
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-600">
          A Central das Cartas não é só compra e venda de carta contemplada.
          Somos uma consultoria especializada em soluções de consórcio para
          diferentes perfis de clientes — pessoa física ou jurídica —, com
          atendimento personalizado para quem quer comprar, vender, planejar
          uma aquisição futura ou entrar em um grupo já em andamento.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {PRODUTOS_SERVICOS.map((produto) => (
          <Reveal key={produto.slug}>
            <div
              id={produto.slug}
              className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:p-8"
            >
              <h2 className="text-xl font-semibold text-primary">{produto.titulo}</h2>
              <p className="mt-3 text-slate-600">{produto.descricao}</p>
              <Link
                href={produto.ctaHref}
                className="mt-5 inline-block rounded-md bg-brand-gradient px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-transform duration-150 hover:-translate-y-0.5 hover:shadow-md"
              >
                {produto.ctaLabel}
              </Link>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <div className="mt-16 border-t border-slate-200 pt-10">
          <h2 className="text-2xl font-bold text-primary md:text-3xl">
            Por que a Central das Cartas
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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

      <Reveal>
        <div className="mt-16 rounded-2xl bg-brand-gradient p-8 text-center sm:p-12">
          <h2 className="text-2xl font-bold text-white md:text-3xl">
            Não sabe qual serviço é o ideal para você?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-white/80">
            Fale com um consultor e receba uma análise personalizada considerando
            seu objetivo, perfil financeiro, valor disponível e prazo desejado.
          </p>
          <Link
            href="/contato"
            className="mt-6 inline-block rounded-md bg-white px-8 py-3 text-lg font-semibold text-primary shadow-lg transition-transform duration-150 hover:-translate-y-0.5 hover:bg-slate-100"
          >
            Falar com um consultor
          </Link>
        </div>
      </Reveal>
    </Container>
  );
}
