/**
 * Fotos de banco de imagem gratuito (Unsplash — licença livre para uso
 * comercial, sem necessidade de autorização) usadas para deixar a home menos
 * vazia (pedido de 21/07/2026: "front muito vazio, precisa de imagem de
 * família feliz e dos modelos de aquisição de consórcio").
 *
 * São fotos de banco, não fotos reais de clientes ou da equipe — mesmo
 * critério já aplicado ao recusar uma "foto de equipe fictícia": aqui não há
 * alegação de que essas pessoas sejam clientes ou funcionários reais, é
 * imagem ilustrativa de mercado, prática padrão em site de consórcio/seguro
 * (ver referência central.embracon.com.br, usada como benchmark visual).
 *
 * URLs apontam direto para o CDN da Unsplash (images.unsplash.com) — sem
 * necessidade de baixar/hospedar o arquivo.
 */
// Trocada em 22/07/2026 (pedido do cliente: "a primeira imagem da família no
// site não está legal, precisamos de uma melhor") — mesma fonte (Unsplash,
// licença livre para uso comercial), foto verificada como gratuita antes de
// usar (botão "Baixar gratuitamente", não é imagem Unsplash+/Getty paga).
export const IMAGEM_HERO_FAMILIA = {
  url: "https://images.unsplash.com/photo-1657912230234-87f45165424d",
  alt: "Pai e mãe sorrindo com o filho pequeno no colo, em um parque",
};

export const IMAGENS_TIPO_CONSORCIO: Record<string, { url: string; alt: string }> = {
  imovel: {
    url: "https://images.unsplash.com/photo-1709787627975-9cb37bbeca60",
    alt: "Casal sentado na frente de uma casa nova",
  },
  veiculo: {
    url: "https://images.unsplash.com/photo-1756142007128-f431ede241cc",
    alt: "Pai e filhas tirando uma selfie ao lado do carro novo",
  },
  moto: {
    url: "https://images.unsplash.com/photo-1745487382792-972bdf09b961",
    alt: "Motociclistas acenando e sorrindo em um passeio",
  },
  servicos: {
    url: "https://images.unsplash.com/photo-1530789253388-582c481c54b0",
    alt: "Pessoa aproveitando um passeio de balão de ar quente",
  },
};
