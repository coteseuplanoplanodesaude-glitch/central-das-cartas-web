export type PostCategoria =
  | "Carta contemplada"
  | "Consórcio"
  | "Documentação"
  | "Segurança"
  | "Venda de carta";

export interface Post {
  slug: string;
  titulo: string;
  descricao: string;
  categoria: PostCategoria;
  publicadoEm: string; // ISO date (YYYY-MM-DD)
  paragrafos: string[];
}
