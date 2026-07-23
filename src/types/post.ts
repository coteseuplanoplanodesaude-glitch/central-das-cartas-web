export type PostCategoria =
  | "Carta contemplada"
  | "Consórcio"
  | "Documentação"
  | "Segurança"
  | "Venda de carta"
  | "Compra de carta";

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
}
