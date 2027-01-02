/**
 * Tipos espelhando o model Carta do Prisma (prisma/schema.prisma) — fonte
 * única de tipos usada pela vitrine pública e pelo admin de cartas, evitando
 * `any` espalhado pelas rotas/Server Components que leem/gravam Carta.
 */

export type TipoConsorcio = "IMOVEL" | "VEICULO" | "MOTO" | "SERVICOS";

export type StatusCarta = "NAO_CONTEMPLADA" | "CONTEMPLADA";

export type StatusPublicacao =
  | "RASCUNHO"
  | "PUBLICADA"
  | "EM_NEGOCIACAO"
  | "VENDIDA"
  | "REMOVIDA";

/**
 * Dado bruto de uma Carta, como vem do Prisma (inclui contato do vendedor —
 * uso interno/admin apenas, nunca exposto em página pública).
 *
 * valorCredito/valorCarta chegam do Prisma como Decimal — nas páginas/Server
 * Components sempre convertemos com Number(...) antes de passar para este
 * tipo (mesmo padrão já usado para outros campos Decimal no projeto).
 */
export interface CartaCompleta {
  id: string;
  tipo: TipoConsorcio;
  administradora: string;
  valorCredito: number;
  valorCarta: number;
  parcelasRestantes: number | null;
  status: StatusCarta;
  cidade: string;
  estado: string;
  descricao: string | null;
  statusPublicacao: StatusPublicacao;
  vendedorNome: string;
  vendedorEmail: string;
  vendedorTelefone: string;
  // Verificação documental junto à administradora (uso interno/admin —
  // portão de publicação, ver src/lib/verificacaoCarta.ts).
  verificadoPor: string | null;
  verificadoEm: Date | null;
  verificacaoEvidencia: string | null;
  verificacaoReferencia: string | null;
  criadoEm: Date;
  atualizadoEm: Date;
}

/**
 * Recorte seguro para exibição pública na vitrine — sem nenhum dado de
 * contato do vendedor. Quem quiser falar sobre a carta usa o LeadForm
 * (cartaId), não o contato direto.
 */
export type CartaPublica = Omit<
  CartaCompleta,
  | "vendedorNome"
  | "vendedorEmail"
  | "vendedorTelefone"
  | "verificadoPor"
  | "verificadoEm"
  | "verificacaoEvidencia"
  | "verificacaoReferencia"
>;

/** Payload do registro da verificação documental pelo admin (carta em RASCUNHO). */
export interface RegistrarVerificacaoInput {
  verificadoPor: string;
  verificacaoEvidencia: string;
  verificacaoReferencia: string;
}

/** Payload de criação de uma nova carta pelo admin (cadastro manual). */
export interface NovaCartaInput {
  tipo: TipoConsorcio;
  administradora: string;
  valorCredito: number;
  valorCarta: number;
  parcelasRestantes?: number;
  status: StatusCarta;
  cidade?: string;
  estado?: string;
  descricao?: string;
  vendedorNome: string;
  vendedorEmail: string;
  vendedorTelefone: string;
}
