import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "@/components/Container";
import { getAllTiposConsorcio, getTipoConsorcioBySlug } from "@/lib/tiposConsorcio";
import { getPostBySlug } from "@/lib/posts";
import { FAQ, buildFaqJsonLd } from "@/lib/marketplaceInfo";
import { IMAGENS_TIPO_CONSORCIO } from "@/lib/images";
import { SITE_URL } from "@/lib/config";

export function generateStaticParams() {
  return getAllTiposConsorcio().map((tipo) => ({ tipo: tipo.slug }));
}

export function generateMetadata({ params }: { params: { tipo: string } }): Metadata {
  const tipo = getTipoConsorcioBySlug(params.tipo);
  if (!tipo) return {};

  return {
    title: tipo.nome,
    description: tipo.descricaoMeta,
    alternates: {
      canonical: `${SITE_URL}/tipos/${tipo.slug}`,
    },
    openGraph: {
      title: tipo.nome,
      description: tipo.descricaoMeta,
      type: "website",
      url: `${SITE_URL}/tipos/${tipo.slug}`,
    },
  };
}

export default function TipoConsorcioPage({ params }: { params: { tipo: string } }) {
  const tipo = getTipoConsorcioBySlug(params.tipo);
  if (!tipo) notFound();

  const postsRelacionados = tipo.postsRelacionados
    .map((slug) => getPostBySlug(slug))
    .filter((post): post is NonNullable<typeof post> => Boolean(post));

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Tipos de consórcio", item: `${SITE_URL}/tipos` },
      { "@type": "ListItem", position: 3, name: tipo.nome, item: `${SITE_URL}/tipos/${tipo.slug}` },
    ],
  };

  // FAQ da página pilar combina as perguntas gerais do site com a(s)
  // pergunta(s) específica(s) deste tipo de consórcio — conteúdo idêntico em
  // toda página pilar seria tratado como fino/duplicado pelo Google.
  const faqCompleto = [...FAQ, ...tipo.faqEspecifico];
  const faqJsonLd = buildFaqJsonLd(faqCompleto);
  const imagemTipo = IMAGENS_TIPO_CONSORCIO[tipo.slug];

  // Service Schema (mesmo padrão do Cote Seu Plano) — descreve o serviço de
  // intermediação/curadoria para este tipo de consórcio. Não é Product
  // Schema porque a Central das Cartas não vende a carta em si (isso é
  // negociado entre comprador e vendedor, formalizado pela administradora)
  // — o que é oferecido é o serviço de intermediação e curadoria.
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: tipo.nome,
    name: tipo.nome,
    description: tipo.descricaoMeta,
    provider: {
      "@type": "Organization",
      name: "Central das Cartas",
      url: SITE_URL,
    },
    url: `${SITE_URL}/tipos/${tipo.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      <Container>
        <nav className="text-sm text-slate-500">
          <Link href="/" className="hover:text-primary">Início</Link>
          {" / "}
          <Link href="/tipos" className="hover:text-primary">Tipos de consórcio</Link>
          {" / "}
          <span className="text-slate-700">{tipo.nome}</span>
        </nav>

        <div className="mt-4 grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <h1 className="text-3xl font-bold text-primary md:text-4xl">{tipo.nome}</h1>
            <p className="mt-2 max-w-2xl text-lg text-slate-600">{tipo.resumo}</p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/comprar"
                className="inline-block rounded-md bg-brand-gradient px-8 py-3 text-lg font-semibold text-white hover:opacity-90"
              >
                Quero comprar
              </Link>
              <Link
                href="/vender"
                className="inline-block rounded-md border border-primary px-8 py-3 text-lg font-semibold text-primary hover:bg-primary hover:text-white"
              >
                Quero vender
              </Link>
              <Link
                href="/contato?interesse=consultoria"
                className="inline-block rounded-md border border-slate-300 px-8 py-3 text-lg font-semibold text-slate-700 hover:border-primary hover:text-primary"
              >
                Falar com um consultor
              </Link>
            </div>
          </div>

          {imagemTipo && (
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-lg">
              <Image
                src={imagemTipo.url}
                alt={imagemTipo.alt}
                fill
                sizes="(min-width: 1024px) 45vw, 90vw"
                className="object-cover"
              />
            </div>
          )}
        </div>
      </Container>

      <div className="bg-slate-50">
        <Container>
          <div className="max-w-2xl space-y-4 py-2">
            {tipo.paragrafos.map((paragrafo, i) => (
              <p key={i} className="text-slate-600">{paragrafo}</p>
            ))}
          </div>
        </Container>
      </div>

      {tipo.secaoReforco && (
        <Container>
          <h2 className="text-2xl font-bold text-primary">{tipo.secaoReforco.titulo}</h2>
          <div className="mt-4 max-w-2xl space-y-4">
            {tipo.secaoReforco.paragrafos.map((paragrafo, i) => (
              <p key={i} className="text-slate-600">{paragrafo}</p>
            ))}
          </div>
        </Container>
      )}

      <Container>
        <h2 className="text-2xl font-bold text-primary">Perguntas frequentes</h2>
        <div className="mt-6 space-y-4">
          {faqCompleto.map((item) => (
            <div key={item.pergunta} className="rounded-lg border border-slate-200 p-6">
              <h3 className="font-semibold text-primary">{item.pergunta}</h3>
              <p className="mt-2 text-slate-600">{item.resposta}</p>
            </div>
          ))}
        </div>
      </Container>

      {postsRelacionados.length > 0 && (
        <div className="bg-slate-50">
          <Container>
            <h2 className="text-2xl font-bold text-primary">Leia também</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {postsRelacionados.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="rounded-lg border border-slate-200 bg-white p-6 hover:border-primary"
                >
                  <span className="text-xs font-semibold uppercase tracking-wide text-accent-dark">
                    {post.categoria}
                  </span>
                  <h3 className="mt-2 font-semibold text-primary">{post.titulo}</h3>
                  <p className="mt-2 text-sm text-slate-600">{post.descricao}</p>
                </Link>
              ))}
            </div>
          </Container>
        </div>
      )}

      <div className="bg-brand-gradient">
        <Container>
          <div className="text-center">
            <h2 className="text-2xl font-bold text-white md:text-3xl">
              Encontre a carta de {tipo.nome.toLowerCase()} ideal
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-white/80">
              Curadoria e acompanhamento especializado, do primeiro contato à formalização.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/comprar"
                className="inline-block rounded-md bg-white px-8 py-3 text-lg font-semibold text-primary hover:bg-slate-100"
              >
                Começar agora
              </Link>
              <Link
                href="/contato?interesse=consultoria"
                className="inline-block rounded-md border border-white/50 px-8 py-3 text-lg font-semibold text-white hover:bg-white/10"
              >
                Falar com um consultor
              </Link>
            </div>
          </div>
        </Container>
      </div>
    </>
  );
}
