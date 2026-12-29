import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "@/components/Container";
import FaqAccordion from "@/components/FaqAccordion";
import TocSidebar, { type TocItem } from "@/components/TocSidebar";
import { getAllPosts, getPostBySlug } from "@/lib/posts";
import { buildFaqJsonLd } from "@/lib/marketplaceInfo";
import { SITE_URL, WHATSAPP_NUMERO, temWhatsApp } from "@/lib/config";
import { imagemOg } from "@/lib/compartilhamento";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getPostBySlug(params.slug);
  if (!post) return {};

  return {
    title: post.titulo,
    description: post.descricao,
    alternates: {
      canonical: `${SITE_URL}/blog/${post.slug}`,
    },
    openGraph: {
      title: post.titulo,
      description: post.descricao,
      type: "article",
      publishedTime: post.publicadoEm,
      locale: "pt_BR",
      siteName: "Central das Cartas",
      url: `${SITE_URL}/blog/${post.slug}`,
      images: [imagemOg("og-guia", post.titulo)],
    },
    twitter: { card: "summary_large_image", images: [imagemOg("og-guia", post.titulo).url] },
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  // Estrutura completa (29/07/2026, replicado do Cote Seu Plano): quando
  // `secoes` existir, usa H2 por seção + índice lateral; senão cai no
  // parágrafo corrido de sempre, sem quebrar os posts que ainda não foram
  // reescritos (mesma migração incremental).
  const temSecoesCompletas = Boolean(post.secoes && post.secoes.length > 0);
  const temFaq = Boolean(post.faq && post.faq.length > 0);

  const postsRelacionados = (post.postsRelacionados ?? [])
    .map((slug) => getPostBySlug(slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const tocItens: TocItem[] = [
    ...(post.secoes?.map((secao) => ({ id: secao.id, titulo: secao.titulo })) ?? []),
    ...(temFaq ? [{ id: "faq", titulo: "Perguntas frequentes" }] : []),
  ];

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.titulo,
    description: post.descricao,
    datePublished: post.publicadoEm,
    author: {
      "@type": "Organization",
      name: "Central das Cartas",
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
      {
        "@type": "ListItem",
        position: 3,
        name: post.titulo,
        item: `${SITE_URL}/blog/${post.slug}`,
      },
    ],
  };

  const faqJsonLd = temFaq ? buildFaqJsonLd(post.faq) : null;

  return (
    <Container className={temSecoesCompletas ? "flex gap-10" : undefined}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      <article className="min-w-0 flex-1">
        <Link href="/blog" className="text-sm font-medium text-accent-dark hover:underline">
          ← Voltar para o blog
        </Link>

        <span className="mt-6 block text-xs font-semibold uppercase tracking-wide text-accent-dark">
          {post.categoria}
        </span>
        <h1 className="mt-2 text-3xl font-bold text-primary">{post.titulo}</h1>
        <time dateTime={post.publicadoEm} className="mt-2 block text-sm text-slate-400">
          {new Date(post.publicadoEm).toLocaleDateString("pt-BR", {
            day: "2-digit",
            month: "long",
            year: "numeric",
          })}
        </time>

        {temSecoesCompletas ? (
          <div className="mt-8 max-w-2xl space-y-10">
            {post.secoes!.map((secao) => (
              <section key={secao.id} id={secao.id} className="scroll-mt-24">
                <h2 className="text-xl font-bold text-primary">{secao.titulo}</h2>
                <div className="mt-3 space-y-4">
                  {secao.paragrafos.map((paragrafo, i) => (
                    <p key={i} className="text-slate-600">{paragrafo}</p>
                  ))}
                </div>
              </section>
            ))}

            {temFaq && (
              <section id="faq" className="scroll-mt-24">
                <h2 className="text-xl font-bold text-primary">Perguntas frequentes</h2>
                <FaqAccordion itens={post.faq!} />
              </section>
            )}

            {post.conclusao && (
              <section className="border-t border-slate-200 pt-6">
                <h2 className="text-xl font-bold text-primary">Conclusão</h2>
                <p className="mt-3 text-slate-600">{post.conclusao}</p>
              </section>
            )}
          </div>
        ) : (
          <div className="mt-8 max-w-2xl space-y-4">
            {post.paragrafos.map((paragrafo, i) => (
              <p key={i} className="text-slate-600">
                {paragrafo}
              </p>
            ))}
          </div>
        )}

        {postsRelacionados.length > 0 && (
          <div className="mt-12 max-w-2xl border-t border-slate-200 pt-8">
            <h2 className="text-lg font-bold text-primary">Leia também</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {postsRelacionados.map((relacionado) => (
                <Link
                  key={relacionado.slug}
                  href={`/blog/${relacionado.slug}`}
                  className="rounded-lg border border-slate-200 bg-white p-4 hover:border-primary"
                >
                  <span className="text-xs font-semibold uppercase tracking-wide text-accent-dark">
                    {relacionado.categoria}
                  </span>
                  <h3 className="mt-1 font-semibold text-primary">{relacionado.titulo}</h3>
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="mt-12 rounded-lg border border-slate-200 bg-slate-50 p-6">
          <p className="font-semibold text-primary">Ficou com alguma dúvida sobre o seu caso?</p>
          <p className="mt-1 text-sm text-slate-600">
            Fale com um consultor e receba orientação sobre comprar ou vender sua carta.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/comprar"
              className="inline-block rounded-md bg-brand-gradient px-6 py-2 text-sm font-semibold text-white hover:opacity-90"
            >
              Quero comprar
            </Link>
            <Link
              href="/vender"
              className="inline-block rounded-md border border-primary px-6 py-2 text-sm font-semibold text-primary hover:bg-primary hover:text-white"
            >
              Quero vender
            </Link>
            {temWhatsApp() && (
              <a
                href={`https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(
                  `Olá! Vi o artigo "${post.titulo}" no blog e queria tirar uma dúvida.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-md border border-[#25D366] px-6 py-2 text-sm font-semibold text-[#25D366] hover:bg-[#25D366]/10"
              >
                Falar no WhatsApp
              </a>
            )}
          </div>
        </div>
      </article>

      {temSecoesCompletas && <TocSidebar itens={tocItens} />}
    </Container>
  );
}
