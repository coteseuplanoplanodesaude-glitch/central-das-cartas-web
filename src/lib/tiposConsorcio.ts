export interface TipoConsorcioInfo {
  slug: string;
  nome: string;
  resumo: string;
  descricaoMeta: string;
  paragrafos: string[];
  faqEspecifico: { pergunta: string; resposta: string }[];
  postsRelacionados: string[]; // slugs de src/lib/posts.ts
  /**
   * Seção de reforço de SEO opcional: H2 + parágrafo(s) próprios, usados
   * para cobrir um termo de busca específico sem duplicar o conteúdo já
   * existente em `paragrafos`. Ver fila priorizada do relatório
   * "Estrategia-SEO-3-sites-23-07-2026.docx", seção 2.5.
   */
  secaoReforco?: { titulo: string; paragrafos: string[] };
}

/**
 * Páginas pilares por tipo de consórcio (mesmo padrão do Cote Seu Plano,
 * src/lib/tiposPlano.ts) — conteúdo próprio por página, linkando para o
 * blog. Nenhuma taxa, prazo ou administradora específica é citada: isso
 * varia por administradora e por carta, e só pode ser confirmado por um
 * consultor caso a caso (mesmo princípio de não inventar dado do Cote Seu
 * Plano).
 */
export const TIPOS_CONSORCIO: TipoConsorcioInfo[] = [
  {
    slug: "imovel",
    nome: "Consórcio de imóvel",
    resumo: "Cartas contempladas para aquisição de imóvel residencial ou comercial.",
    descricaoMeta:
      "Entenda como funciona uma carta contemplada de consórcio de imóvel, o que avaliar antes de comprar ou vender e como a Central das Cartas ajuda nesse processo.",
    paragrafos: [
      "Uma carta contemplada de consórcio de imóvel dá ao titular o direito ao crédito para compra de um imóvel residencial ou comercial, já tendo sido sorteada ou vencido um lance. Antes de usar esse crédito, a cota pode ser negociada com outra pessoa interessada, respeitando as regras da administradora responsável por aquele grupo de consórcio.",
      "No caso de imóvel, o valor de crédito costuma ser mais alto e o prazo restante de pagamento das parcelas pode variar bastante de carta para carta — por isso, mais do que olhar o valor de entrada, vale entender o saldo devedor remanescente e o número de parcelas restantes antes de decidir comprar ou vender.",
      "Para quem está vendendo uma carta de imóvel já contemplada, o processo de transferência de cota segue as regras específicas da administradora, e normalmente exige documentação do vendedor, do comprador e aprovação de cadastro por parte da administradora.",
      "A Central das Cartas atua na intermediação: conecta quem quer comprar e quem quer vender, com curadoria da oferta e acompanhamento de um consultor — a formalização da cessão em si é sempre feita junto à administradora responsável pelo consórcio.",
    ],
    faqEspecifico: [
      {
        pergunta: "O valor da carta de imóvel é igual ao valor do crédito?",
        resposta:
          "Não necessariamente. O valor de negociação da carta (o que se paga para assumir a cota) costuma ser diferente do valor de crédito disponível, e depende de fatores como saldo devedor e parcelas restantes. Um consultor ajuda a entender essa conta caso a caso.",
      },
    ],
    postsRelacionados: [
      "o-que-e-carta-de-consorcio-contemplada",
      "documentacao-necessaria-para-transferir-cota",
    ],
    // Reforço de SEO (fila do relatório 23/07/2026, item 2): termo
    // "consórcio para casas", 8.100 buscas/mês, CPC alto (US$3,85). Conteúdo
    // novo (comparação contemplada x consórcio novo para quem quer comprar
    // casa), reaproveitando apenas fatos já publicados em src/lib/posts.ts
    // (sem juros, taxa de administração, prazo mais longo em imóvel) — não
    // duplica os parágrafos acima, que falam de venda/negociação da carta
    // já contemplada.
    secaoReforco: {
      titulo: "Consórcio para casas: carta contemplada ou consórcio novo?",
      paragrafos: [
        "Quem pesquisa consórcio para casas costuma encontrar dois caminhos: comprar uma carta de imóvel já contemplada, com o crédito disponível logo após a transferência de cota, ou entrar em um grupo novo e aguardar a contemplação por sorteio ou lance. A escolha entre os dois depende principalmente do prazo que se pode esperar e do valor disponível para negociar a cota agora.",
        "Nos dois casos, consórcio para casas segue a mesma lógica dos demais bens: não há cobrança de juros, e o principal custo é a taxa de administração cobrada pela administradora do grupo, além de eventual seguro. Como o valor de crédito de imóvel costuma ser mais alto, os grupos tendem a ter prazos mais longos que os de veículo — o que também influencia o saldo devedor e as parcelas restantes de uma carta já contemplada. Um consultor da Central das Cartas ajuda a comparar as duas alternativas antes de qualquer decisão.",
      ],
    },
  },
  {
    slug: "veiculo",
    nome: "Consórcio de veículo",
    resumo: "Cartas contempladas de consórcio de carro, com crédito pronto para uso.",
    descricaoMeta:
      "Como funciona uma carta contemplada de consórcio de veículo, o que verificar antes de comprar ou vender, e como negociar com segurança.",
    paragrafos: [
      "A carta de consórcio de veículo segue a mesma lógica geral: uma cota que já foi contemplada (por sorteio ou lance) e cujo crédito ainda não foi utilizado pode ser negociada com outra pessoa, dentro das regras da administradora responsável.",
      "Por ter valor de crédito geralmente menor que o de imóvel, o consórcio de veículo costuma ter um ciclo de negociação mais rápido — mas isso não dispensa a mesma atenção a documentação, saldo devedor e taxas de transferência, que variam por administradora.",
      "Quem está pensando em vender uma carta de veículo contemplada deve considerar que o valor de negociação leva em conta o quanto já foi pago e quantas parcelas ainda restam, não apenas o valor do crédito disponível.",
      "Para quem quer comprar, comparar mais de uma oferta de carta de veículo — considerando prazo restante, valor de parcela e taxa de administração — ajuda a identificar a opção com melhor custo-benefício antes de negociar.",
    ],
    faqEspecifico: [
      {
        pergunta: "Dá para usar o crédito da carta de veículo em qualquer marca ou modelo?",
        resposta:
          "Isso depende das regras do grupo de consórcio e da administradora — algumas têm crédito vinculado a uma faixa de valor livre para qualquer veículo, outras têm regras mais específicas. Confirmamos esse detalhe antes de fechar a negociação.",
      },
    ],
    postsRelacionados: ["o-que-e-carta-de-consorcio-contemplada", "taxas-e-custos-na-transferencia-de-cota"],
    // Reforço de SEO (fila do relatório 23/07/2026): termo "carros no
    // consórcio", 40.500 buscas/mês. Conteúdo novo (comparação contemplada
    // x consórcio novo), reaproveitando apenas fatos já publicados em
    // src/lib/posts.ts (sem juros, taxa de administração, sorteio/lance) —
    // não duplica os parágrafos acima, que falam de venda/negociação da
    // carta já contemplada.
    secaoReforco: {
      titulo: "Carros no consórcio: carta contemplada ou consórcio novo?",
      paragrafos: [
        "Quem pesquisa carros no consórcio geralmente encontra dois caminhos possíveis: comprar uma carta já contemplada, com o crédito disponível logo após a transferência de cota, ou entrar em um grupo novo, participando dos sorteios e lances até ser contemplado. A escolha entre os dois depende principalmente do quanto se pode esperar e do valor disponível para negociar a cota agora.",
        "Nos dois casos, carros no consórcio seguem a mesma lógica: não há cobrança de juros, e o principal custo é a taxa de administração cobrada pela administradora do grupo, além de eventual seguro — o percentual varia de administradora para administradora. Um consultor da Central das Cartas ajuda a comparar as duas alternativas considerando prazo e objetivo antes de qualquer decisão.",
      ],
    },
  },
  {
    slug: "moto",
    nome: "Consórcio de moto",
    resumo: "Cartas contempladas de consórcio de motocicleta.",
    descricaoMeta:
      "Entenda como negociar uma carta contemplada de consórcio de moto com segurança, documentação necessária e cuidados antes de comprar ou vender.",
    paragrafos: [
      "O consórcio de moto segue o mesmo princípio dos demais: uma cota contemplada pode ser negociada antes do uso do crédito, respeitando as regras específicas da administradora responsável por aquele grupo.",
      "Por ter valor de crédito geralmente mais baixo que imóvel ou veículo, costuma ser uma modalidade de entrada para quem está começando a negociar cartas contempladas — mas os mesmos cuidados com documentação e verificação de saldo devedor continuam valendo.",
      "Antes de negociar, vale confirmar o prazo restante de pagamento e se há alguma pendência no grupo de consórcio que possa afetar a transferência de cota.",
      "A curadoria da Central das Cartas ajuda a verificar esses pontos antes de a oferta entrar no marketplace, reduzindo o risco de surpresa durante a negociação.",
    ],
    faqEspecifico: [
      {
        pergunta: "Carta de moto contemplada vale a pena para quem quer revender depois?",
        resposta:
          "Depende do objetivo de cada comprador. Um consultor pode ajudar a avaliar se faz mais sentido usar o crédito ou revender a cota, considerando o cenário específico da carta.",
      },
    ],
    postsRelacionados: ["o-que-e-carta-de-consorcio-contemplada"],
  },
  {
    slug: "servicos",
    nome: "Consórcio de serviços",
    resumo: "Cartas contempladas de consórcio de serviços.",
    descricaoMeta:
      "Como funciona o consórcio de serviços, quando uma carta contemplada faz sentido, e cuidados na hora de negociar.",
    paragrafos: [
      "O consórcio de serviços é uma modalidade menos conhecida que imóvel ou veículo, mas segue a mesma estrutura: uma cota contemplada dá direito a um crédito que pode ser usado para contratar o serviço previsto no regulamento do grupo, ou negociado com outra pessoa antes do uso.",
      "Como as regras de uso do crédito variam bastante entre administradoras nessa modalidade, é ainda mais importante confirmar, antes de comprar, exatamente o que pode ser feito com aquele crédito específico.",
      "Para quem está vendendo, o processo de transferência segue o mesmo caminho das demais modalidades: aprovação da administradora, documentação do comprador e formalização da cessão de cota.",
      "Por ser uma modalidade com menos oferta no mercado secundário, contar com curadoria e um consultor que já tenha experiência nesse tipo de negociação ajuda tanto quem compra quanto quem vende.",
    ],
    faqEspecifico: [
      {
        pergunta: "O crédito do consórcio de serviços pode ser convertido em dinheiro?",
        resposta:
          "Isso depende do regulamento específico do grupo e da administradora — não é uma regra universal. Confirmamos essa possibilidade antes de qualquer negociação.",
      },
    ],
    postsRelacionados: ["o-que-e-carta-de-consorcio-contemplada"],
  },
];

export function getAllTiposConsorcio(): TipoConsorcioInfo[] {
  return TIPOS_CONSORCIO;
}

export function getTipoConsorcioBySlug(slug: string): TipoConsorcioInfo | undefined {
  return TIPOS_CONSORCIO.find((t) => t.slug === slug);
}

/**
 * Label amigável do enum TipoConsorcio do Prisma (IMOVEL/VEICULO/MOTO/
 * SERVICOS) — fonte única usada em LeadForm, vitrine e admin de cartas, em
 * vez de duplicar o mesmo mapa em cada arquivo.
 */
export const TIPO_CONSORCIO_LABEL: Record<string, string> = {
  IMOVEL: "Imóvel",
  VEICULO: "Veículo",
  MOTO: "Moto",
  SERVICOS: "Serviços",
};

/** slug (usado nas rotas /tipos/[tipo] e /vitrine?tipo=) -> valor do enum Prisma. */
export function slugParaTipoConsorcio(slug: string): string {
  return slug.toUpperCase();
}
