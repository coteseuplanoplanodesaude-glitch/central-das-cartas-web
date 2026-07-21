/**
 * Fonte única de verdade para conteúdo institucional reutilizado em várias
 * páginas (home, /servicos, tipos de consórcio, chat) — mesmo padrão do Cote
 * Seu Plano (src/lib/planosInfo.ts). Evita duplicar os mesmos dados em
 * múltiplos arquivos e divergir com o tempo.
 *
 * Reposicionamento (21/07/2026): a Central das Cartas deixou de se
 * apresentar só como "marketplace de compra e venda de carta contemplada" e
 * passou a comunicar o portfólio completo de consultoria em consórcios — ver
 * PRODUTOS_SERVICOS abaixo. Nenhuma taxa, prazo ou administradora específica
 * foi adicionada; o reposicionamento é sobre amplitude de serviço, não sobre
 * dado financeiro que ainda não temos.
 */

/**
 * Portfólio completo de produtos/serviços. Cada item aponta para a rota que
 * já existe (LeadForm em /comprar e /vender; /contato para os fluxos mais
 * consultivos que ainda não têm formulário dedicado, para não fabricar um
 * fluxo de captação que a Fase 1 ainda não implementa).
 */
export const PRODUTOS_SERVICOS = [
  {
    slug: "analise-para-aquisicao",
    titulo: "Análise para Aquisição de Carta Nova ou em Andamento",
    resumo: "A primeira etapa: uma análise para saber o melhor caminho antes de adquirir uma carta.",
    descricao:
      "Antes de qualquer decisão, analisamos seu objetivo, perfil financeiro e prazo desejado para indicar o melhor caminho para adquirir uma carta — seja uma carta nova, formando um consórcio, seja uma carta em andamento, entrando em um grupo já existente.",
    ctaLabel: "Solicitar análise",
    ctaHref: "/contato?interesse=consultoria",
  },
  {
    slug: "compra-da-sua-carta",
    titulo: "Compra da Sua Carta",
    resumo: "Compramos cartas de clientes que querem vender sua cota.",
    descricao:
      "Compramos cartas de consórcio de clientes que desejam vender suas cotas, conduzindo todo o processo com transparência, segurança e análise documental.",
    ctaLabel: "Vender minha carta",
    ctaHref: "/vender",
  },
  {
    slug: "venda-de-cartas-contempladas",
    titulo: "Venda de Cartas Contempladas",
    resumo: "Cartas já contempladas, prontas para uso do crédito.",
    descricao:
      "Disponibilizamos cartas contempladas de diferentes administradoras, segmentos e valores para clientes que desejam utilizar o crédito com maior agilidade.",
    ctaLabel: "Ver cartas contempladas",
    ctaHref: "/comprar",
  },
  {
    slug: "venda-de-cartas-em-andamento",
    titulo: "Venda de Cartas em Andamento",
    resumo: "Cotas em andamento com condições específicas.",
    descricao:
      "Oferecemos cartas em andamento para clientes que buscam condições específicas e oportunidades dentro do mercado de consórcios.",
    ctaLabel: "Ver cartas em andamento",
    ctaHref: "/comprar",
  },
  {
    slug: "formacao-de-novos-consorcios",
    titulo: "Formação de Novos Consórcios",
    resumo: "Para quem quer começar um consórcio do zero.",
    descricao:
      "Atendemos clientes que desejam iniciar um novo consórcio para realizar projetos futuros, sempre com orientação especializada.",
    ctaLabel: "Falar com um consultor",
    ctaHref: "/contato?interesse=formar-consorcio",
  },
  {
    slug: "entrada-em-grupos-em-andamento",
    titulo: "Entrada em Grupos em Andamento",
    resumo: "Ingresse em um grupo já formado, com prazo mais curto.",
    descricao:
      "Analisamos grupos de consórcio já existentes para identificar oportunidades que atendam aos objetivos financeiros e ao prazo desejado pelo cliente.",
    ctaLabel: "Falar com um consultor",
    ctaHref: "/contato?interesse=entrar-grupo",
  },
  {
    slug: "consultoria-especializada",
    titulo: "Consultoria Especializada em Consórcios",
    resumo: "Uma análise personalizada antes de qualquer decisão.",
    descricao:
      "Cada cliente recebe uma análise personalizada para identificar a melhor estratégia, considerando objetivo do investimento, perfil financeiro, valor disponível para pagamento, prazo desejado, tipo de bem ou serviço e a estratégia mais adequada para alcançar a contemplação.",
    ctaLabel: "Agendar uma análise",
    ctaHref: "/contato?interesse=consultoria",
  },
] as const;

export const COMO_FUNCIONA = [
  {
    titulo: "Busque ou cadastre",
    desc: "Compradores buscam por tipo, valor e administradora. Vendedores cadastram a carta em poucos passos.",
  },
  {
    titulo: "Compare oportunidades",
    desc: "Veja detalhes de cada carta e compare condições antes de avançar.",
  },
  {
    titulo: "Fale com um consultor",
    desc: "Um especialista tira dúvidas e conduz a negociação com segurança.",
  },
  {
    titulo: "Formalize com a administradora",
    desc: "A cessão de cota é formalizada junto à administradora responsável pelo consórcio.",
  },
];

export const DIFERENCIAIS = [
  {
    icone: "🎯",
    titulo: "Consultoria personalizada",
    texto:
      "Antes de qualquer indicação, analisamos objetivo, perfil financeiro, valor disponível e prazo desejado.",
  },
  {
    icone: "📦",
    titulo: "Portfólio completo",
    texto:
      "Comprar carta contemplada, vender sua cota, entrar em um grupo em andamento ou formar um consórcio novo — tudo em um só lugar.",
  },
  {
    icone: "🔎",
    titulo: "Curadoria e segurança documental",
    texto: "Cartas verificadas e um fluxo pensado para proteger seus dados e documentos.",
  },
  {
    icone: "🔍",
    titulo: "Transparência",
    texto: "Condições visíveis antes de qualquer contato, sem letra miúda.",
  },
  {
    icone: "🤝",
    titulo: "Atendimento consultivo",
    texto: "Um consultor acompanha cada negociação do início até a formalização com a administradora.",
  },
  {
    icone: "💡",
    titulo: "Tecnologia a favor da sua decisão",
    texto:
      "Curadoria digital e um assistente virtual ajudam a entender as opções antes de falar com um consultor.",
  },
];

// Substitui a seção de "Depoimentos" que este site nunca teve (mesmo
// raciocínio já aplicado no Cote Seu Plano, 17/07/2026): sem cliente real
// ainda, a seção de confiança traz compromissos reais e verificáveis da
// própria empresa — cada frase aqui já existe em algum outro lugar do site
// (FAQ, /comprar, /vender), não é dado novo inventado para preencher espaço.
// Quando existir depoimento real de cliente com autorização de uso, é aí que
// entra Review/AggregateRating — não antes.
export const COMPROMISSOS = [
  {
    icone: "⏱️",
    titulo: "Resposta rápida",
    texto:
      "Nosso compromisso é responder cada solicitação em até 15 minutos, em horário comercial.",
  },
  {
    icone: "⚖️",
    titulo: "Consultoria imparcial",
    texto:
      "Orientamos pela estratégia mais adequada ao seu objetivo — comprar, vender, entrar em um grupo ou formar um consórcio novo — sem empurrar uma solução padrão.",
  },
  {
    icone: "💸",
    titulo: "Sem custo para avaliar",
    texto:
      "A avaliação da sua carta e a orientação inicial de um consultor não têm custo. Taxas de transferência, quando existirem, são cobradas pela administradora, não pela Central das Cartas.",
  },
  {
    icone: "🛟",
    titulo: "Suporte até a formalização",
    texto:
      "Acompanhamos você do primeiro contato até a formalização junto à administradora responsável pelo consórcio.",
  },
];

/**
 * Timeline específica da página /vender (21/07/2026, prompt "venda sua
 * carta") — mais detalhada que o COMO_FUNCIONA genérico, focada só no fluxo
 * de quem quer vender. Nenhum prazo específico é prometido (ex.: "X dias
 * para vender"), só a sequência do processo.
 */
export const COMO_FUNCIONA_VENDA = [
  { titulo: "Você envia os dados da sua carta", desc: "Preencha o formulário com as informações que você tiver disponíveis." },
  { titulo: "Nossa equipe realiza uma análise completa", desc: "Um consultor confere as informações enviadas e organiza os próximos passos." },
  {
    titulo: "Avaliamos administradora, saldo devedor, lance, grupo, prazo e liquidez",
    desc: "Cada carta é analisada nas suas particularidades — não existe fórmula única de mercado.",
  },
  { titulo: "Apresentamos uma proposta transparente", desc: "Você recebe a proposta com clareza sobre como ela foi calculada, sem letra miúda." },
  { titulo: "Cuidamos de toda a documentação", desc: "Acompanhamos a organização dos documentos exigidos pela administradora." },
  {
    titulo: "Pagamento com segurança após a conclusão do processo",
    desc: "O repasse acontece após a formalização da cessão junto à administradora responsável.",
  },
];

/**
 * Diferenciais específicos da página /vender, com a linguagem pedida no
 * prompt "venda sua carta" (21/07/2026) — separado do DIFERENCIAIS genérico
 * porque o tom aqui é falado diretamente com quem quer vender uma carta.
 * Todas as frases descrevem compromisso de atendimento, não estatística ou
 * número que não temos como comprovar.
 */
export const DIFERENCIAIS_VENDA = [
  {
    icone: "🎯",
    titulo: "Atendimento especializado",
    texto: "Consultores com experiência em negociação de cartas de consórcio, do primeiro contato à formalização.",
  },
  {
    icone: "🆓",
    titulo: "Avaliação gratuita",
    texto: "Avaliar sua carta e receber uma proposta não tem custo nenhum.",
  },
  {
    icone: "🔍",
    titulo: "Processo transparente",
    texto: "Você acompanha cada etapa da negociação, sem letra miúda.",
  },
  {
    icone: "⚖️",
    titulo: "Segurança na formalização",
    texto: "A cessão de cota é sempre formalizada junto à administradora responsável, com acompanhamento de um consultor.",
  },
  {
    icone: "🤐",
    titulo: "Sigilo absoluto",
    texto: "Seus dados e as informações da sua carta são tratados com confidencialidade, conforme a LGPD.",
  },
  {
    icone: "🇧🇷",
    titulo: "Atendimento em todo o Brasil",
    texto: "Atendimento remoto para quem quer vender uma carta em qualquer estado.",
  },
  {
    icone: "🧑‍💼",
    titulo: "Equipe especializada em consórcios",
    texto: "Consultores dedicados a entender as particularidades de cada administradora e grupo.",
  },
  {
    icone: "📋",
    titulo: "Análise personalizada",
    texto: "Cada carta é avaliada individualmente, considerando saldo devedor, prazo restante e grupo.",
  },
];

export const FAQ = [
  {
    pergunta: "A Central das Cartas só compra e vende cartas contempladas?",
    resposta:
      "Não. Além da compra e venda de cartas contempladas, a Central das Cartas atua na venda de cartas em andamento, na formação de novos consórcios, na entrada em grupos já existentes e na consultoria especializada para quem ainda não sabe qual caminho seguir.",
  },
  {
    pergunta: "O que é uma carta de consórcio contemplada?",
    resposta:
      "É a cota de um consórcio que já foi sorteada ou teve lance vencedor, dando ao contemplado o direito ao crédito — antes de usar esse crédito, a cota pode ser negociada com outra pessoa, respeitando as regras da administradora.",
  },
  {
    pergunta: "Posso começar um consórcio novo pela Central das Cartas?",
    resposta:
      "Sim. Para quem prefere planejar uma compra futura em vez de negociar uma cota existente, um consultor orienta a formação de um consórcio novo, considerando objetivo, valor e prazo desejado.",
  },
  {
    pergunta: "Como funciona a consultoria especializada?",
    resposta:
      "Um consultor analisa seu objetivo, perfil financeiro, valor disponível e prazo desejado, e indica a estratégia mais adequada — comprar uma carta contemplada, entrar em um grupo em andamento, formar um consórcio novo ou vender uma cota que você já tem.",
  },
  {
    pergunta: "A Central das Cartas é a administradora do consórcio?",
    resposta:
      "Não. A Central das Cartas é a consultoria e intermediária que conecta e orienta cada cliente. A formalização — seja de uma cessão de cota, seja da entrada em um grupo — é sempre feita junto à administradora responsável por aquele consórcio, seguindo as regras dela.",
  },
  {
    pergunta: "É seguro comprar uma carta contemplada de terceiros?",
    resposta:
      "A transferência de cota é um processo formal e previsto nas regras dos consórcios, mas exige atenção a documentação e taxas. Por isso a Central das Cartas oferece curadoria e acompanhamento de um consultor durante a negociação.",
  },
  {
    pergunta: "A avaliação da minha carta ou a consultoria inicial têm custo?",
    resposta:
      "Não. Anunciar sua carta para avaliação e receber orientação inicial de um consultor não tem custo — eventuais taxas de transferência são cobradas pela administradora, não pela Central das Cartas.",
  },
];

export function buildFaqJsonLd(faqs: { pergunta: string; resposta: string }[] = FAQ) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.pergunta,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.resposta,
      },
    })),
  };
}
