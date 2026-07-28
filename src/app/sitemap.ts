import type { MetadataRoute } from "next";
import { getPostsPublicados } from "@/lib/posts";
import { getAllTiposConsorcio } from "@/lib/tiposConsorcio";
import { SITE_URL } from "@/lib/config";
import { prisma } from "@/lib/prisma";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routes = [
    "",
    "/servicos",
    "/vitrine",
    "/comprar",
    "/vender",
    "/como-funciona",
    "/tipos",
    "/rio-de-janeiro",
    "/o-que-e-carta-de-credito-contemplada",
    "/contato",
    "/blog",
  ];
  const paginas: MetadataRoute.Sitemap = routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.7,
  }));

  const posts: MetadataRoute.Sitemap = getPostsPublicados().map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.publicadoEm),
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  const tipos: MetadataRoute.Sitemap = getAllTiposConsorcio().map((tipo) => ({
    url: `${SITE_URL}/tipos/${tipo.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  // Cartas publicadas entram no sitemap individualmente — enquanto não
  // houver nenhuma (início de operação), essa lista fica vazia, o que é o
  // estado esperado, não um bug.
  const cartasPublicadas = await prisma.carta.findMany({
    where: { statusPublicacao: "PUBLICADA" },
    select: { id: true, atualizadoEm: true },
  });
  const cartas: MetadataRoute.Sitemap = cartasPublicadas.map((carta) => ({
    url: `${SITE_URL}/vitrine/${carta.id}`,
    lastModified: carta.atualizadoEm,
    changeFrequency: "daily",
    priority: 0.6,
  }));

  return [...paginas, ...posts, ...tipos, ...cartas];
}
