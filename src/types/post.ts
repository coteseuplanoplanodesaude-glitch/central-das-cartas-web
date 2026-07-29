export type PostCategoria =
  | "Carta contemplada"
  | "Consórcio"
  | "Documentação"
  | "Segurança"
  | "Venda de carta"
  | "Compra de carta";

/**
 * Seção com H2 próprio dentro do artigo (29/07/2026, replicado do Cote Seu
 * Plano) — permite estruturar o artigo em blocos com subtítulo real em vez
 * de um H1 seguido só de parágrafos soltos.
 */
export interface SecaoPost {
  id: string;
  titulo: string;
  paragrafos: string[];
}

export interface Post {
  slug: string;
  titulo: string;
  descricao: string;
  categoria: PostCategoria;
  publicadoEm: string; // ISO date (YYYY-MM-DD)
  paragrafos: string[];
  // Adicionado em 23/07/2026 — mesmo mecanismo de rascunho já usado na
  // Recreio Solidário: rascunho gerado fica com publicado=false até revisão
  // humana. Só publicado=true entra na listagem /blog e no sitemap; a URL
  // direta /blog/[slug] continua acessível pra quem estiver revisando.
  publicado: boolean;
  /** Corpo estruturado em seções com H2 (ver `SecaoPost`). Opcional: só os posts já reescritos usam; os demais continuam em `paragrafos`. */
  secoes?: SecaoPost[];
  /** FAQ específico do artigo — vira FAQPage schema + acordeão `<details>`. */
  faq?: { pergunta: string; resposta: string }[];
  /** Conclusão curta antes do CTA final. */
  conclusao?: string;
  /** Slugs de outros posts para a seção "Leia também" (link interno real). */
  postsRelacionados?: string[];
}
