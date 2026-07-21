import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "@/components/Container";
import { getAllPosts, getPostBySlug } from "@/lib/posts";
import { SITE_URL, WHATSAPP_NUMERO, temWhatsApp } from "@/lib/config";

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
    },
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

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

  return (
    <Container>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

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

      <div className="mt-8 max-w-2xl space-y-4">
        {post.paragrafos.map((paragrafo, i) => (
          <p key={i} className="text-slate-600">
            {paragrafo}
          </p>
        ))}
      </div>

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
    </Container>
  );
}
