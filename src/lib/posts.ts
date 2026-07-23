import type { Post } from "@/types/post";

/**
 * Blog evergreen sobre cartas de consórcio contempladas — mesmo princípio do
 * projeto irmão Cote Seu Plano (src/lib/posts.ts): conteúdo estático em
 * código por enquanto, sem inventar taxa, prazo ou administradora específica
 * (isso varia por administradora e por carta, e deve ser confirmado por um
 * consultor caso a caso).
 */
const POSTS: Post[] = [
  {
    // Rascunho gerado em 23/07/2026 — poster diário do blog. Aguardando
    // revisão humana (publicado: false). Tema escolhido por preencher uma
    // lacuna real: quase todos os posts existentes falam do lado de quem
    // vende a carta; este é o primeiro sob a ótica de quem quer comprar.
    slug: "como-comprar-uma-carta-de-consorcio-contemplada",
    titulo: "Como comprar uma carta de consórcio contemplada: passo a passo para quem quer comprar",
    descricao:
      "Veja o passo a passo geral de como funciona a compra de uma carta de consórcio contemplada, da escolha da cota até a formalização com a administradora.",
    categoria: "Compra de carta",
    publicadoEm: "2026-07-23",
    paragrafos: [
      "Comprar uma carta de consórcio já contemplada é uma forma de acessar o crédito para um bem — imóvel, veículo ou outra modalidade — sem esperar o prazo normal de sorteio ou sem precisar dar lance dentro de um grupo novo. Mas, assim como na venda, o processo tem etapas específicas que vale entender antes de procurar uma cota disponível.",
      "O primeiro passo é definir claramente o que você procura: valor de crédito necessário, tipo de bem, e prazo restante que faz sentido para o seu planejamento. Ter esses critérios claros facilita filtrar as opções disponíveis em uma plataforma com curadoria, em vez de avaliar anúncios genéricos sem verificação prévia — um cuidado importante, já detalhado em outro artigo deste blog sobre os riscos de negociar sem curadoria.",
      "Com uma cota de interesse identificada, o passo seguinte é pedir a documentação detalhada: saldo devedor atual, número de parcelas restantes, taxas envolvidas na transferência e situação cadastral do grupo. Esses números variam de carta para carta e de administradora para administradora, e são eles — não o valor de crédito anunciado — que determinam se a negociação faz sentido financeiramente.",
      "Depois de alinhado o valor da cessão entre comprador e vendedor, o comprador passa por uma análise de cadastro feita pela própria administradora, já que estará assumindo as obrigações restantes do contrato original. Esse é um processo formal, com prazo próprio, que não depende só do acordo entre as partes.",
      "A etapa final é a assinatura do termo de cessão de cota, que substitui formalmente o participante original pelo novo. Só depois dessa formalização — nunca antes, por meio de acordos informais ou pagamentos antecipados fora do processo oficial — a transferência deve ser considerada concluída.",
      "Um consultor da Central das Cartas pode acompanhar todo esse processo do lado de quem compra: ajudando a levantar a documentação da cota, confirmar os números reais junto à administradora e conduzir a negociação até a formalização, reduzindo o risco de surpresas no meio do caminho.",
    ],
    publicado: false,
  },
  {
    slug: "o-que-e-carta-de-consorcio-contemplada",
    titulo: "O que é uma carta de consórcio contemplada",
    descricao:
      "Entenda o que é uma carta contemplada de consórcio, como ela é gerada e o que significa negociar essa cota com outra pessoa.",
    categoria: "Carta contemplada",
    publicadoEm: "2026-07-20",
    paragrafos: [
      "Uma carta de consórcio contemplada é a cota de um participante de consórcio que já foi sorteada ou teve lance vencedor, dando a esse participante o direito ao crédito previsto no grupo — para comprar um imóvel, veículo, moto ou contratar um serviço, dependendo da modalidade. A contemplação acontece dentro do funcionamento normal do consórcio, sem depender de negociação com terceiros.",
      "O que torna essa cota negociável é que, antes de usar o crédito, o contemplado pode optar por transferir a cota para outra pessoa interessada, em vez de utilizá-la ele mesmo. Essa transferência — chamada de cessão de cota — é formalizada junto à administradora responsável pelo consórcio, seguindo as regras específicas dela.",
      "Do lado de quem compra, a vantagem costuma ser evitar o período de espera até a própria contemplação (que pode levar meses ou anos, dependendo do grupo), pagando para assumir uma cota que já está contemplada. Do lado de quem vende, a vantagem é transformar em recurso imediato uma cota que, de outra forma, ficaria disponível só quando o crédito fosse efetivamente usado.",
      "Como cada consórcio tem regras próprias — sobre prazo, taxa de administração, saldo devedor e condições de transferência —, não existe um valor ou uma condição padrão de mercado para todas as cartas. Cada negociação depende dos detalhes específicos daquela cota, e é isso que a curadoria da Central das Cartas busca deixar claro antes de qualquer contato entre comprador e vendedor.",
      "Antes de comprar ou vender uma carta contemplada, o mais seguro é confirmar com um consultor os detalhes daquela cota específica — saldo devedor, parcelas restantes, taxas e documentação exigida —, em vez de se basear apenas no valor de crédito anunciado.",
    ],
    publicado: true,
  },
  {
    slug: "como-funciona-lance-e-sorteio-no-consorcio",
    titulo: "Como funciona a contemplação por sorteio e por lance no consórcio",
    descricao:
      "Entenda a diferença entre contemplação por sorteio e por lance no consórcio, e como isso afeta uma carta contemplada disponível para negociação.",
    categoria: "Consórcio",
    publicadoEm: "2026-07-20",
    paragrafos: [
      "Em um grupo de consórcio, a contemplação — o momento em que um participante passa a ter direito ao crédito — acontece de duas formas principais: por sorteio, que segue uma lógica de sorte entre os participantes ativos do grupo em cada assembleia, ou por lance, quando o participante oferece antecipar parte ou todo o valor das parcelas restantes para ser contemplado antes da sua vez no sorteio.",
      "Uma carta contemplada por lance, em geral, já teve uma parte maior do valor total quitada antecipadamente pelo participante original — o que pode significar um saldo devedor menor e parcelas restantes também menores, mas isso não é uma regra fixa e varia conforme o valor do lance ofertado e as regras do grupo.",
      "Já uma carta contemplada por sorteio pode ter sido contemplada bem cedo no consórcio, quando ainda restam a maior parte das parcelas, ou mais perto do fim, dependendo apenas do momento em que o sorteio favoreceu aquele participante.",
      "Para quem está avaliando comprar uma carta, entender se a contemplação foi por sorteio ou por lance ajuda a interpretar melhor o saldo devedor e o prazo restante — mas o único jeito de confirmar os números exatos daquela cota específica é consultando a documentação fornecida pela administradora, nunca por estimativa genérica.",
      "Por isso, antes de fechar qualquer negociação, o recomendado é que um consultor confirme junto à documentação da carta como se deu a contemplação e quais são as condições reais de saldo e prazo — informação que não deve ser assumida com base só no tipo de contemplação.",
    ],
    publicado: true,
  },
  {
    slug: "documentacao-necessaria-para-transferir-cota",
    titulo: "Documentação necessária para transferir uma cota de consórcio",
    descricao:
      "Veja, em linhas gerais, que tipo de documentação costuma ser pedida para formalizar a transferência de uma carta de consórcio contemplada.",
    categoria: "Documentação",
    publicadoEm: "2026-07-20",
    paragrafos: [
      "A transferência de uma carta de consórcio contemplada — tecnicamente chamada de cessão de cota — é formalizada junto à administradora responsável pelo grupo, e não apenas entre comprador e vendedor. Isso significa que a documentação exigida é definida pela administradora, e pode variar de uma para outra.",
      "Em geral, o processo costuma envolver documentos de identificação e comprovação de dados tanto do vendedor (cedente) quanto do comprador (cessionário), além de uma análise de cadastro do novo participante pela administradora, já que ele estará assumindo as obrigações restantes do contrato.",
      "Também é comum a administradora exigir a quitação de eventuais pendências do vendedor antes de autorizar a transferência, e a assinatura de um termo formal de cessão de cota, que substitui o participante original pelo novo, mantendo as condições do contrato original de consórcio.",
      "Como os documentos exigidos e o tempo de aprovação variam por administradora, o caminho mais seguro é levantar essa lista específica assim que uma negociação avança, em vez de presumir que o processo será igual ao de outra carta ou outra administradora já negociada antes.",
      "Um consultor da Central das Cartas acompanha esse levantamento junto à administradora responsável pela carta, para que tanto comprador quanto vendedor saibam exatamente o que precisa ser reunido antes de avançar com a negociação.",
    ],
    publicado: true,
  },
  {
    slug: "riscos-de-comprar-carta-contemplada-sem-curadoria",
    titulo: "Riscos de comprar uma carta contemplada sem curadoria",
    descricao:
      "Entenda por que negociar uma carta de consórcio contemplada diretamente, sem verificação prévia, pode gerar riscos evitáveis.",
    categoria: "Segurança",
    publicadoEm: "2026-07-20",
    paragrafos: [
      "Negociar uma carta de consórcio contemplada diretamente com um desconhecido, sem nenhuma verificação prévia, expõe tanto comprador quanto vendedor a riscos que curadoria e acompanhamento especializado ajudam a reduzir — não eliminam por completo, mas tornam a negociação mais segura.",
      "Um dos riscos mais comuns é a divergência entre o que foi informado sobre a carta (saldo devedor, parcelas restantes, valor de crédito) e o que consta de fato na documentação da administradora. Sem confirmar isso antes de avançar, o comprador pode assumir uma cota em condições diferentes das esperadas.",
      "Outro risco é o de pendências não informadas — parcelas em atraso, restrições cadastrais do vendedor ou do próprio grupo de consórcio — que podem atrasar ou até impedir a aprovação da transferência pela administradora depois que valores já foram combinados entre as partes.",
      "Há também o risco mais básico de fraude: anúncios de cartas que não existem, ou que já foram vendidas para outra pessoa, aproveitando a pressa de quem quer fechar negócio rápido. Verificar a existência e a situação real da carta antes de qualquer pagamento é o cuidado mais importante nesse tipo de negociação.",
      "A curadoria da Central das Cartas busca reduzir esses riscos verificando informações da carta antes de ela entrar no marketplace, e um consultor acompanha a negociação do primeiro contato até a formalização junto à administradora — mas cabe sempre ao comprador e ao vendedor confirmar, na documentação oficial, os detalhes finais antes de fechar negócio.",
    ],
    publicado: true,
  },
  {
    slug: "como-vender-sua-carta-contemplada",
    titulo: "Como vender sua carta de consórcio contemplada",
    descricao:
      "Passo a passo geral de como funciona a venda de uma carta de consórcio já contemplada, do anúncio à formalização com a administradora.",
    categoria: "Venda de carta",
    publicadoEm: "2026-07-20",
    paragrafos: [
      "Quem já tem uma carta de consórcio contemplada e decide não usar o crédito pode negociar essa cota com outra pessoa interessada, em vez de deixá-la parada. O processo, em linhas gerais, começa por reunir a documentação da carta — situação do saldo devedor, parcelas restantes e regras da administradora sobre cessão de cota.",
      "Com essas informações em mãos, o próximo passo é divulgar a carta para possíveis compradores. Fazer isso em um marketplace com curadoria, como a Central das Cartas, ajuda a alcançar interessados que já esperam esse tipo de negociação, em vez de depender só de contatos pessoais.",
      "Depois de um comprador interessado ser identificado, a negociação do valor da cessão costuma considerar o quanto já foi pago, o saldo devedor restante e o valor de crédito disponível — não existe uma fórmula única, e o valor final depende do acordo entre as partes dentro do que a administradora permite.",
      "A etapa final é a formalização: o comprador passa por análise de cadastro da administradora, a documentação de ambas as partes é apresentada, e a cessão de cota é assinada, substituindo formalmente o participante original pelo novo.",
      "Um consultor da Central das Cartas pode acompanhar todo esse processo, ajudando a organizar a documentação, divulgar a carta para o público certo e conduzir a negociação até a formalização junto à administradora.",
    ],
    publicado: true,
  },
  {
    slug: "taxas-e-custos-na-transferencia-de-cota",
    titulo: "Taxas e custos na transferência de uma cota de consórcio",
    descricao:
      "Entenda, de forma geral, que tipos de taxa podem existir na transferência de uma carta de consórcio contemplada.",
    categoria: "Consórcio",
    publicadoEm: "2026-07-20",
    paragrafos: [
      "Além do valor combinado entre comprador e vendedor pela cessão da cota, a transferência de uma carta de consórcio contemplada pode envolver taxas cobradas diretamente pela administradora responsável pelo grupo — o tipo e o valor dessas taxas variam por administradora, e não existe um percentual único de mercado.",
      "É comum existir uma taxa de transferência de titularidade, cobrada para formalizar a substituição do participante original pelo novo comprador. Também pode haver, dependendo do contrato original, encargos relacionados à taxa de administração ainda não quitada ao longo das parcelas restantes.",
      "Vale reforçar que essas taxas são diferentes do valor da negociação da carta em si (o que o comprador paga ao vendedor pela cota) — são dois valores separados, e ambos precisam entrar na conta de quem está avaliando se a compra compensa financeiramente.",
      "Como os valores exatos dependem da administradora, do grupo e das condições específicas daquela carta, o caminho mais seguro é pedir, antes de fechar negócio, um detalhamento por escrito de todas as taxas envolvidas na transferência — nunca presumir que serão iguais às de outra negociação já feita antes.",
      "Um consultor da Central das Cartas ajuda a levantar esse detalhamento junto à administradora responsável, para que tanto comprador quanto vendedor tenham clareza do custo total antes de avançar com a negociação.",
    ],
    publicado: true,
  },
  {
    slug: "vale-a-pena-vender-carta-contemplada",
    titulo: "Vale a pena vender uma carta contemplada?",
    descricao:
      "Situações em que vender uma carta contemplada costuma fazer sentido, e pontos que vale considerar antes de decidir.",
    categoria: "Venda de carta",
    publicadoEm: "2026-07-21",
    paragrafos: [
      "Não existe uma resposta única para “vale a pena vender?” — depende do que o titular da carta precisa no momento e do que pretendia fazer com o crédito. Quem já tinha planejado usar o crédito para comprar o bem previsto normalmente ganha mais mantendo a carta; quem precisa de recurso imediato ou mudou de plano costuma se beneficiar mais de negociar a cota.",
      "Um ponto a considerar é o quanto já foi pago em relação ao saldo devedor restante: quanto mais próximo o grupo estiver do fim do prazo (ou quanto maior a parcela já quitada), maior tende a ser a diferença entre o valor de crédito e o saldo devedor — o que costuma tornar a cota mais atrativa para negociação.",
      "Também vale considerar o tempo que faltaria para a contemplação, caso a pessoa optasse por não vender e seguir pagando até usar o crédito diretamente — em alguns casos esse prazo pode ser longo, dependendo do grupo e da forma de contemplação.",
      "Antes de decidir, o mais seguro é conversar com um consultor sobre o cenário específico daquela carta: saldo devedor, prazo restante, condições da administradora e o que o titular pretende fazer com o valor da negociação. Não existe fórmula genérica que sirva para todas as cartas.",
    ],
    publicado: true,
  },
  {
    slug: "quanto-vale-minha-carta-de-consorcio",
    titulo: "Quanto vale minha carta de consórcio?",
    descricao:
      "Os fatores que costumam influenciar o valor de negociação de uma carta de consórcio, e como ter uma primeira estimativa.",
    categoria: "Venda de carta",
    publicadoEm: "2026-07-21",
    paragrafos: [
      "O valor de negociação de uma carta de consórcio não é igual ao valor de crédito disponível — ele costuma refletir principalmente a diferença entre o crédito e o saldo devedor restante, mas também é influenciado por outros fatores, como o prazo que falta para o fim do grupo, a administradora responsável e a demanda por aquele tipo de bem no momento.",
      "Uma cota com saldo devedor baixo em relação ao crédito (ou seja, com a maior parte das parcelas já paga) tende a ter uma diferença maior a favor de quem vende. Já uma cota recém-contemplada, com a maior parte das parcelas ainda por pagar, costuma ter uma diferença menor.",
      "Para ter uma primeira ideia, um cálculo simples é considerar o valor do crédito menos o saldo devedor — esse número dá um ponto de partida, mas não é o valor final de negociação, que também depende de condições específicas da administradora e do interesse de quem está comprando naquele momento.",
      "Na Central das Cartas, a calculadora na página de venda usa exatamente essa conta (crédito menos saldo devedor) para dar uma estimativa inicial. A proposta final, no entanto, sempre vem de uma análise completa feita por um consultor, considerando também administradora, grupo, prazo e liquidez de mercado.",
    ],
    publicado: true,
  },
  {
    slug: "carta-contemplada-ou-em-andamento-qual-vende-mais",
    titulo: "Carta contemplada ou em andamento: qual vende mais?",
    descricao:
      "Diferenças entre negociar uma carta já contemplada e uma cota ainda em andamento, e o que costuma pesar na hora de vender.",
    categoria: "Venda de carta",
    publicadoEm: "2026-07-21",
    paragrafos: [
      "Uma carta contemplada já tem o direito ao crédito garantido — foi sorteada ou venceu um lance —, o que costuma facilitar a negociação, já que o comprador sabe que pode usar o crédito assim que a cessão for aprovada pela administradora. Por isso, cartas contempladas costumam atrair mais interessados.",
      "Uma cota em andamento (ainda não contemplada) também pode ser negociada, mas o comprador está assumindo uma posição no grupo que ainda depende de sorteio ou lance para ser contemplada — o que torna esse tipo de negociação mais específica, geralmente interessante para quem já entende bem como funciona o consórcio e está disposto a esperar ou dar lance.",
      "Isso não significa que uma cota em andamento não tenha valor: dependendo de quanto já foi pago e das condições do grupo, ela pode ser uma opção interessante para quem quer entrar em um consórcio com parte do caminho já percorrido, geralmente com um investimento menor do que começar um grupo do zero.",
      "O tipo de comprador interessado tende a variar entre os dois casos — por isso, ter curadoria e divulgação para o público certo faz diferença tanto para quem vende uma carta contemplada quanto para quem vende uma cota em andamento.",
    ],
    publicado: true,
  },
  {
    slug: "como-evitar-golpes-na-venda-de-cartas",
    titulo: "Como evitar golpes na venda de cartas de consórcio",
    descricao:
      "Cuidados que quem está vendendo uma carta de consórcio deve ter para evitar golpes durante a negociação.",
    categoria: "Segurança",
    publicadoEm: "2026-07-21",
    paragrafos: [
      "Quem está vendendo uma carta de consórcio também está exposto a riscos — não só quem compra. Um golpe comum é o “comprador” pedir para o vendedor antecipar algum pagamento (taxa, cadastro, documentação) antes de qualquer formalização real junto à administradora, prometendo fechar negócio rápido em troca.",
      "Outro cuidado importante é nunca assinar nenhum documento de transferência ou cessão fora do processo oficial da administradora responsável pelo consórcio — qualquer formalização de venda de cota deve passar por ela, não apenas por um acordo verbal ou informal entre vendedor e comprador.",
      "Vale também desconfiar de propostas com pressa excessiva (“só pode fechar hoje”) ou de compradores que evitam confirmar a própria identidade e dados de contato — negociações sérias suportam bem verificação e um tempo razoável de análise.",
      "Ter curadoria e um consultor acompanhando a negociação — como no processo da Central das Cartas — ajuda a reduzir esse tipo de risco, já que a formalização segue sempre o caminho oficial junto à administradora responsável, e o pagamento ao vendedor acontece depois da conclusão desse processo, não antes.",
    ],
    publicado: true,
  },
  {
    slug: "quanto-tempo-demora-para-vender-uma-carta",
    titulo: "Quanto tempo demora para vender uma carta de consórcio?",
    descricao:
      "O que costuma influenciar o tempo de negociação e formalização da venda de uma carta de consórcio.",
    categoria: "Venda de carta",
    publicadoEm: "2026-07-21",
    paragrafos: [
      "O tempo para vender uma carta de consórcio varia bastante e depende de mais de um fator — por isso a Central das Cartas evita prometer um prazo fixo (tipo “vendemos em X dias”) que não seria real para todas as cartas.",
      "Um dos fatores é encontrar um comprador interessado nas condições daquela carta específica (tipo de bem, valor de crédito, saldo devedor, administradora) — cartas com condições mais buscadas pelo mercado tendem a atrair interessados mais rápido.",
      "Outro fator é o tempo de análise de cadastro e aprovação da transferência pela própria administradora, que é uma etapa formal e não depende só do vendedor ou do comprador — esse prazo varia de administradora para administradora.",
      "Ter a documentação da carta organizada desde o início — situação do saldo devedor, parcelas restantes, dados cadastrais — ajuda a não perder tempo depois que um comprador interessado aparece. É por isso que a análise inicial da Central das Cartas já levanta esses pontos assim que a carta é cadastrada.",
    ],
    publicado: true,
  },
];

export function getAllPosts(): Post[] {
  return [...POSTS].sort((a, b) => (a.publicadoEm < b.publicadoEm ? 1 : -1));
}

// Adicionado em 23/07/2026 — só os posts com publicado=true entram na
// listagem pública /blog e no sitemap. getAllPosts() continua retornando
// tudo (usado em generateStaticParams, pra rascunho ficar acessível por
// URL direta durante a revisão).
export function getPostsPublicados(): Post[] {
  return getAllPosts().filter((post) => post.publicado);
}

export function getPostBySlug(slug: string): Post | undefined {
  return POSTS.find((post) => post.slug === slug);
}
