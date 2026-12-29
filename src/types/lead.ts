/**
 * COMPRAR/VENDER cobrem os 3 primeiros produtos do portfólio (aquisição de
 * cartas = VENDER do ponto de vista do cliente; venda de contempladas e de
 * cartas em andamento = COMPRAR do ponto de vista do cliente).
 * FORMAR_CONSORCIO, ENTRAR_GRUPO e CONSULTORIA cobrem os 3 serviços mais
 * consultivos (ver lib/marketplaceInfo.ts > PRODUTOS_SERVICOS), capturados
 * pelo formulário em /contato em vez de por um fluxo de compra/venda.
 */
export type TipoInteresse =
  | "COMPRAR"
  | "VENDER"
  | "FORMAR_CONSORCIO"
  | "ENTRAR_GRUPO"
  | "CONSULTORIA";
export type TipoConsorcio = "IMOVEL" | "VEICULO" | "MOTO" | "SERVICOS";

/** Label amigável para exibir no admin, e-mails e no próprio formulário. */
export const LABEL_TIPO_INTERESSE: Record<TipoInteresse, string> = {
  COMPRAR: "Comprar carta",
  VENDER: "Vender carta",
  FORMAR_CONSORCIO: "Formar consórcio novo",
  ENTRAR_GRUPO: "Entrar em grupo em andamento",
  CONSULTORIA: "Consultoria especializada",
};

/** Verbo/ação usado em frases ("Recebemos seu pedido para ..."), e-mails e botão do formulário. */
export const ACAO_TIPO_INTERESSE: Record<TipoInteresse, string> = {
  COMPRAR: "encontrar uma carta",
  VENDER: "anunciar sua carta",
  FORMAR_CONSORCIO: "formar um consórcio novo",
  ENTRAR_GRUPO: "entrar em um grupo em andamento",
  CONSULTORIA: "receber uma consultoria especializada",
};

export interface NovoLeadInput {
  /** Aceite da Política de privacidade (caixa desmarcada por padrão). */
  consentimento?: boolean;
  consentimentoVersao?: string;
  nome: string;
  email: string;
  telefone: string;
  tipoInteresse: TipoInteresse;
  tipoConsorcio?: TipoConsorcio;
  cartaId?: string;
  mensagem?: string;
  origem?: string;
  /** Honeypot anti-spam — deve chegar sempre vazio de um envio humano. */
  website?: string;
}
