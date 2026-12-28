import type { Metadata } from "next";
import { compartilhamento } from "@/lib/compartilhamento";
import Link from "next/link";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import { getPostsPublicados } from "@/lib/posts";
import { SITE_URL } from "@/lib/config";

export const metadata: Metadata = {
  ...compartilhamento("og-guia", "Blog da Central das Cartas", "/blog"),
  title: "Blog",
  description:
    "Artigos sobre cartas de consórcio contempladas, documentação, taxas e segurança na negociação.",
  alternates: {
    canonical: `${SITE_URL}/blog`,
  },
};

export default function BlogPage() {
  const posts = getPostsPublicados();

  return (
    <Container className="py-16 sm:py-20">
      <Reveal>
        <h1 className="text-3xl font-bold text-primary md:text-4xl">Blog</h1>
        <p className="mt-4 max-w-2xl text-slate-600">
          Conteúdo sobre cartas de consórcio contempladas, documentação,
          taxas e segurança para te ajudar a negociar com mais confiança.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-primary hover:shadow-md"
            >
              <span className="text-xs font-semibold uppercase tracking-wide text-accent-dark">
                {post.categoria}
              </span>
              <h2 className="mt-2 text-lg font-semibold text-primary">{post.titulo}</h2>
              <p className="mt-2 text-sm text-slate-600">{post.descricao}</p>
              <time dateTime={post.publicadoEm} className="mt-4 block text-xs text-slate-400">
                {new Date(post.publicadoEm).toLocaleDateString("pt-BR", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                })}
              </time>
            </Link>
          ))}
        </div>
      </Reveal>
    </Container>
  );
}
