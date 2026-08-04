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
    // Tema escolhido por preencher uma lacuna real: quase todos os posts
    // existentes falam do lado de quem vende a carta; este é o primeiro
    // sob a ótica de quem quer comprar. Revisado e aprovado pelo cliente
    // em 23/07/2026.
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
    secoes: [
      {
        id: "o-que-e-comprar-carta-contemplada",
        titulo: "O que significa comprar uma carta contemplada",
        paragrafos: [
          "Comprar uma carta de consórcio já contemplada é uma forma de acessar o crédito para um bem — imóvel, veículo ou outra modalidade — sem esperar o prazo normal de sorteio ou sem precisar dar lance dentro de um grupo novo.",
          "Mas, assim como na venda, o processo tem etapas específicas que vale entender antes de procurar uma cota disponível.",
        ],
      },
      {
        id: "defina-o-que-procura",
        titulo: "Defina o que você procura antes de buscar",
        paragrafos: [
          "O primeiro passo é definir claramente o que você procura: valor de crédito necessário, tipo de bem, e prazo restante que faz sentido para o seu planejamento.",
          "Ter esses critérios claros facilita filtrar as opções disponíveis em uma plataforma com curadoria, em vez de avaliar anúncios genéricos sem verificação prévia.",
        ],
      },
      {
        id: "peca-a-documentacao-detalhada",
        titulo: "Peça a documentação detalhada da cota",
        paragrafos: [
          "Com uma cota de interesse identificada, o passo seguinte é pedir a documentação detalhada: saldo devedor atual, número de parcelas restantes, taxas envolvidas na transferência e situação cadastral do grupo.",
          "Esses números variam de carta para carta e de administradora para administradora, e são eles — não o valor de crédito anunciado — que determinam se a negociação faz sentido financeiramente.",
        ],
      },
      {
        id: "analise-de-cadastro",
        titulo: "Análise de cadastro pela administradora",
        paragrafos: [
          "Depois de alinhado o valor da cessão entre comprador e vendedor, o comprador passa por uma análise de cadastro feita pela própria administradora, já que estará assumindo as obrigações restantes do contrato original.",
          "Esse é um processo formal, com prazo próprio, que não depende só do acordo entre as partes.",
        ],
      },
      {
        id: "assinatura-do-termo-de-cessao",
        titulo: "Assinatura do termo de cessão",
        paragrafos: [
          "A etapa final é a assinatura do termo de cessão de cota, que substitui formalmente o participante original pelo novo.",
          "Só depois dessa formalização — nunca antes, por meio de acordos informais ou pagamentos antecipados fora do processo oficial — a transferência deve ser considerada concluída.",
        ],
      },
    ],
    faq: [
      {
        pergunta: "O que preciso definir antes de procurar uma carta para comprar?",
        resposta: "Valor de crédito necessário, tipo de bem e prazo restante que faz sentido para o seu planejamento. Isso facilita filtrar as opções disponíveis em vez de avaliar anúncios genéricos.",
      },
      {
        pergunta: "Por que pedir documentação detalhada antes de negociar?",
        resposta: "Porque saldo devedor, parcelas restantes, taxas e situação cadastral do grupo variam de carta para carta — são esses números, não o valor de crédito anunciado, que determinam se a negociação compensa.",
      },
      {
        pergunta: "Quem analisa o cadastro do comprador?",
        resposta: "A própria administradora do consórcio, já que o comprador estará assumindo as obrigações restantes do contrato original. É um processo formal, com prazo próprio.",
      },
      {
        pergunta: "Quando a transferência da carta é considerada concluída?",
        resposta: "Somente depois da assinatura do termo de cessão de cota junto à administradora — nunca antes, por meio de acordos informais ou pagamentos antecipados fora do processo oficial.",
      },
    ],
    conclusao:
      "Comprar uma carta contemplada envolve definir critérios claros, confirmar a documentação real da cota, passar pela análise de cadastro e só então formalizar a cessão. Um consultor da Central das Cartas pode acompanhar todo esse processo, reduzindo o risco de surpresas no meio do caminho.",
    postsRelacionados: ["o-que-e-carta-de-consorcio-contemplada", "documentacao-necessaria-para-transferir-cota"],
    publicado: true,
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
    secoes: [
      {
        id: "o-que-e-a-carta-contemplada",
        titulo: "O que é uma carta contemplada",
        paragrafos: [
          "Uma carta de consórcio contemplada é a cota de um participante de consórcio que já foi sorteada ou teve lance vencedor, dando a esse participante o direito ao crédito previsto no grupo — para comprar um imóvel, veículo, moto ou contratar um serviço, dependendo da modalidade.",
          "A contemplação acontece dentro do funcionamento normal do consórcio, sem depender de negociação com terceiros.",
        ],
      },
      {
        id: "por-que-a-cota-e-negociavel",
        titulo: "Por que essa cota pode ser negociada",
        paragrafos: [
          "O que torna essa cota negociável é que, antes de usar o crédito, o contemplado pode optar por transferir a cota para outra pessoa interessada, em vez de utilizá-la ele mesmo. Essa transferência — chamada de cessão de cota — é formalizada junto à administradora responsável pelo consórcio.",
          "Do lado de quem compra, a vantagem costuma ser evitar o período de espera até a própria contemplação. Do lado de quem vende, a vantagem é transformar em recurso imediato uma cota que, de outra forma, ficaria disponível só quando o crédito fosse efetivamente usado.",
        ],
      },
      {
        id: "cada-consorcio-tem-regras-proprias",
        titulo: "Cada consórcio tem regras próprias",
        paragrafos: [
          "Como cada consórcio tem regras próprias — sobre prazo, taxa de administração, saldo devedor e condições de transferência —, não existe um valor ou uma condição padrão de mercado para todas as cartas.",
          "Cada negociação depende dos detalhes específicos daquela cota, e é isso que a curadoria da Central das Cartas busca deixar claro antes de qualquer contato entre comprador e vendedor.",
        ],
      },
    ],
    faq: [
      {
        pergunta: "Uma carta contemplada garante o crédito imediatamente?",
        resposta: "O direito ao crédito já existe assim que a cota é contemplada. Para o novo comprador, o crédito fica disponível depois da cessão ser aprovada e formalizada junto à administradora.",
      },
      {
        pergunta: "O que é cessão de cota?",
        resposta: "É a transferência formal do direito sobre a carta contemplada de um participante para outro, feita junto à administradora responsável, seguindo as regras específicas dela.",
      },
      {
        pergunta: "Existe um valor padrão para negociar uma carta contemplada?",
        resposta: "Não. Cada consórcio tem regras próprias sobre prazo, taxa de administração, saldo devedor e condições de transferência, então cada negociação depende dos detalhes específicos daquela cota.",
      },
      {
        pergunta: "Como saber os detalhes reais de uma carta antes de negociar?",
        resposta: "O mais seguro é confirmar com um consultor os detalhes daquela cota específica — saldo devedor, parcelas restantes, taxas e documentação exigida — em vez de se basear no valor de crédito anunciado.",
      },
    ],
    conclusao:
      "Carta contemplada é a cota de quem já foi sorteado ou venceu um lance no consórcio, e pode ser negociada com outra pessoa antes do uso do crédito. Como não existe padrão único de mercado, confirmar os detalhes reais de cada cota com um consultor é o que garante uma negociação segura.",
    postsRelacionados: ["como-comprar-uma-carta-de-consorcio-contemplada", "como-vender-sua-carta-contemplada"],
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
    secoes: [
      {
        id: "sorteio-x-lance",
        titulo: "Contemplação por sorteio x por lance",
        paragrafos: [
          "Em um grupo de consórcio, a contemplação — o momento em que um participante passa a ter direito ao crédito — acontece de duas formas principais: por sorteio, que segue uma lógica de sorte entre os participantes ativos do grupo em cada assembleia, ou por lance, quando o participante oferece antecipar parte ou todo o valor das parcelas restantes para ser contemplado antes da sua vez no sorteio.",
        ],
      },
      {
        id: "carta-contemplada-por-lance",
        titulo: "O que costuma diferenciar a carta contemplada por lance",
        paragrafos: [
          "Uma carta contemplada por lance, em geral, já teve uma parte maior do valor total quitada antecipadamente pelo participante original — o que pode significar um saldo devedor menor e parcelas restantes também menores, mas isso não é uma regra fixa e varia conforme o valor do lance ofertado e as regras do grupo.",
        ],
      },
      {
        id: "carta-contemplada-por-sorteio",
        titulo: "O que costuma diferenciar a carta contemplada por sorteio",
        paragrafos: [
          "Já uma carta contemplada por sorteio pode ter sido contemplada bem cedo no consórcio, quando ainda restam a maior parte das parcelas, ou mais perto do fim, dependendo apenas do momento em que o sorteio favoreceu aquele participante.",
        ],
      },
      {
        id: "o-que-isso-muda-para-quem-compra",
        titulo: "O que isso muda para quem está avaliando comprar",
        paragrafos: [
          "Para quem está avaliando comprar uma carta, entender se a contemplação foi por sorteio ou por lance ajuda a interpretar melhor o saldo devedor e o prazo restante — mas o único jeito de confirmar os números exatos daquela cota específica é consultando a documentação fornecida pela administradora, nunca por estimativa genérica.",
          "Por isso, antes de fechar qualquer negociação, o recomendado é que um consultor confirme junto à documentação da carta como se deu a contemplação e quais são as condições reais de saldo e prazo.",
        ],
      },
    ],
    faq: [
      {
        pergunta: "Uma carta contemplada por lance tem saldo devedor menor?",
        resposta: "Costuma ser comum, já que parte maior do valor total foi quitada antecipadamente, mas não é uma regra fixa — depende do valor do lance ofertado e das regras do grupo específico.",
      },
      {
        pergunta: "Carta contemplada por sorteio é mais vantajosa que por lance?",
        resposta: "Não necessariamente. O tipo de contemplação por si só não determina se a carta é mais ou menos vantajosa — o saldo devedor e o prazo restante dependem do momento específico em que a contemplação ocorreu.",
      },
      {
        pergunta: "Como sei se uma carta foi contemplada por sorteio ou lance?",
        resposta: "Essa informação consta na documentação fornecida pela administradora responsável pelo grupo — não deve ser assumida por estimativa.",
      },
      {
        pergunta: "O tipo de contemplação muda o processo de transferência da cota?",
        resposta: "Não, o processo de cessão de cota segue a mesma lógica geral independentemente de a carta ter sido contemplada por sorteio ou por lance.",
      },
    ],
    conclusao:
      "Sorteio e lance são as duas formas de contemplação em um consórcio, e cada uma pode influenciar o saldo devedor e o prazo restante da carta — mas sem substituir a confirmação dos números reais na documentação da administradora antes de qualquer negociação.",
    postsRelacionados: ["o-que-e-carta-de-consorcio-contemplada", "quanto-vale-minha-carta-de-consorcio"],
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
    secoes: [
      {
        id: "quem-define-a-documentacao",
        titulo: "Quem define a documentação exigida",
        paragrafos: [
          "A transferência de uma carta de consórcio contemplada — tecnicamente chamada de cessão de cota — é formalizada junto à administradora responsável pelo grupo, e não apenas entre comprador e vendedor.",
          "Isso significa que a documentação exigida é definida pela administradora, e pode variar de uma para outra.",
        ],
      },
      {
        id: "documentos-de-vendedor-e-comprador",
        titulo: "Documentos do vendedor e do comprador",
        paragrafos: [
          "Em geral, o processo costuma envolver documentos de identificação e comprovação de dados tanto do vendedor (cedente) quanto do comprador (cessionário), além de uma análise de cadastro do novo participante pela administradora, já que ele estará assumindo as obrigações restantes do contrato.",
        ],
      },
      {
        id: "quitacao-de-pendencias-e-termo-de-cessao",
        titulo: "Quitação de pendências e termo de cessão",
        paragrafos: [
          "Também é comum a administradora exigir a quitação de eventuais pendências do vendedor antes de autorizar a transferência, e a assinatura de um termo formal de cessão de cota, que substitui o participante original pelo novo, mantendo as condições do contrato original de consórcio.",
        ],
      },
      {
        id: "por-que-nao-presumir-a-mesma-lista",
        titulo: "Por que não presumir a mesma lista de documentos",
        paragrafos: [
          "Como os documentos exigidos e o tempo de aprovação variam por administradora, o caminho mais seguro é levantar essa lista específica assim que uma negociação avança, em vez de presumir que o processo será igual ao de outra carta ou outra administradora já negociada antes.",
        ],
      },
    ],
    faq: [
      {
        pergunta: "A documentação exigida é igual em todas as administradoras?",
        resposta: "Não. A documentação é definida por cada administradora e pode variar de uma para outra — vale levantar a lista específica assim que a negociação avança.",
      },
      {
        pergunta: "Quais documentos costumam ser pedidos na transferência?",
        resposta: "Documentos de identificação e comprovação de dados do vendedor (cedente) e do comprador (cessionário), além da análise de cadastro do novo participante pela administradora.",
      },
      {
        pergunta: "Pendências do vendedor podem impedir a transferência?",
        resposta: "Sim, é comum a administradora exigir a quitação de eventuais pendências do vendedor antes de autorizar a cessão de cota.",
      },
      {
        pergunta: "O que formaliza a troca do participante na cota?",
        resposta: "A assinatura de um termo formal de cessão de cota junto à administradora, que substitui o participante original pelo novo, mantendo as condições do contrato original.",
      },
    ],
    conclusao:
      "A documentação para transferir uma cota é definida pela administradora responsável, não por comprador e vendedor, e varia entre elas. Levantar a lista específica no início da negociação — em vez de presumir — evita atraso na aprovação da cessão.",
    postsRelacionados: ["como-comprar-uma-carta-de-consorcio-contemplada", "taxas-e-custos-na-transferencia-de-cota"],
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
    secoes: [
      {
        id: "por-que-curadoria-importa",
        titulo: "Por que a curadoria reduz risco na negociação",
        paragrafos: [
          "Negociar uma carta de consórcio contemplada diretamente com um desconhecido, sem nenhuma verificação prévia, expõe tanto comprador quanto vendedor a riscos que curadoria e acompanhamento especializado ajudam a reduzir — não eliminam por completo, mas tornam a negociação mais segura.",
        ],
      },
      {
        id: "divergencia-de-informacoes",
        titulo: "Divergência entre o anunciado e o real",
        paragrafos: [
          "Um dos riscos mais comuns é a divergência entre o que foi informado sobre a carta (saldo devedor, parcelas restantes, valor de crédito) e o que consta de fato na documentação da administradora. Sem confirmar isso antes de avançar, o comprador pode assumir uma cota em condições diferentes das esperadas.",
        ],
      },
      {
        id: "pendencias-nao-informadas",
        titulo: "Pendências não informadas",
        paragrafos: [
          "Outro risco é o de pendências não informadas — parcelas em atraso, restrições cadastrais do vendedor ou do próprio grupo de consórcio — que podem atrasar ou até impedir a aprovação da transferência pela administradora depois que valores já foram combinados entre as partes.",
        ],
      },
      {
        id: "risco-de-fraude",
        titulo: "O risco de fraude",
        paragrafos: [
          "Há também o risco mais básico de fraude: anúncios de cartas que não existem, ou que já foram vendidas para outra pessoa, aproveitando a pressa de quem quer fechar negócio rápido. Verificar a existência e a situação real da carta antes de qualquer pagamento é o cuidado mais importante nesse tipo de negociação.",
        ],
      },
    ],
    faq: [
      {
        pergunta: "Comprar carta contemplada sem curadoria é sempre golpe?",
        resposta: "Não necessariamente, mas expõe a mais risco: divergência de informações, pendências não reveladas e possibilidade de fraude. Curadoria e acompanhamento especializado reduzem esse risco, sem eliminá-lo por completo.",
      },
      {
        pergunta: "O que fazer se a informação anunciada não bater com a documentação?",
        resposta: "Não avançar com o pagamento até confirmar os números reais (saldo devedor, parcelas restantes, valor de crédito) diretamente na documentação fornecida pela administradora.",
      },
      {
        pergunta: "Pendências do vendedor podem travar a negociação depois de combinado o valor?",
        resposta: "Sim — parcelas em atraso ou restrições cadastrais podem atrasar ou impedir a aprovação da transferência mesmo depois de valores já combinados entre as partes.",
      },
      {
        pergunta: "Como evitar cair em um anúncio de carta que não existe?",
        resposta: "Verificar a existência e a situação real da carta antes de qualquer pagamento — esse é o cuidado mais importante para evitar fraude nesse tipo de negociação.",
      },
    ],
    conclusao:
      "Negociar sem curadoria expõe comprador e vendedor a riscos evitáveis: informação divergente, pendências ocultas e fraude. A curadoria da Central das Cartas verifica a carta antes de ela entrar no marketplace, mas confirmar os detalhes finais na documentação oficial continua sendo responsabilidade de ambas as partes.",
    postsRelacionados: ["como-evitar-golpes-na-venda-de-cartas", "documentacao-necessaria-para-transferir-cota"],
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
    secoes: [
      {
        id: "reuna-a-documentacao-da-carta",
        titulo: "Reúna a documentação da carta",
        paragrafos: [
          "Quem já tem uma carta de consórcio contemplada e decide não usar o crédito pode negociar essa cota com outra pessoa interessada, em vez de deixá-la parada. O processo, em linhas gerais, começa por reunir a documentação da carta — situação do saldo devedor, parcelas restantes e regras da administradora sobre cessão de cota.",
        ],
      },
      {
        id: "divulgue-para-o-publico-certo",
        titulo: "Divulgue a carta para o público certo",
        paragrafos: [
          "Com essas informações em mãos, o próximo passo é divulgar a carta para possíveis compradores. Fazer isso em um marketplace com curadoria, como a Central das Cartas, ajuda a alcançar interessados que já esperam esse tipo de negociação, em vez de depender só de contatos pessoais.",
        ],
      },
      {
        id: "negocie-o-valor-da-cessao",
        titulo: "Negocie o valor da cessão",
        paragrafos: [
          "Depois de um comprador interessado ser identificado, a negociação do valor da cessão costuma considerar o quanto já foi pago, o saldo devedor restante e o valor de crédito disponível — não existe uma fórmula única, e o valor final depende do acordo entre as partes dentro do que a administradora permite.",
        ],
      },
      {
        id: "formalize-a-cessao",
        titulo: "Formalize a cessão junto à administradora",
        paragrafos: [
          "A etapa final é a formalização: o comprador passa por análise de cadastro da administradora, a documentação de ambas as partes é apresentada, e a cessão de cota é assinada, substituindo formalmente o participante original pelo novo.",
        ],
      },
    ],
    faq: [
      {
        pergunta: "O que reunir antes de anunciar minha carta para venda?",
        resposta: "Situação do saldo devedor, parcelas restantes e as regras da administradora sobre cessão de cota — essa documentação organizada agiliza toda a negociação depois.",
      },
      {
        pergunta: "Onde é mais eficiente divulgar uma carta contemplada?",
        resposta: "Em um marketplace com curadoria, como a Central das Cartas, que já alcança interessados que esperam esse tipo de negociação, em vez de depender só de contatos pessoais.",
      },
      {
        pergunta: "Como é definido o valor de venda da cota?",
        resposta: "Não existe fórmula única — costuma considerar o quanto já foi pago, o saldo devedor restante e o valor de crédito disponível, dentro do que a administradora permite.",
      },
      {
        pergunta: "O que acontece na formalização da venda?",
        resposta: "O comprador passa por análise de cadastro da administradora, a documentação de ambas as partes é apresentada, e a cessão de cota é assinada, substituindo o participante original pelo novo.",
      },
    ],
    conclusao:
      "Vender uma carta contemplada envolve reunir a documentação, divulgar para o público certo, negociar o valor da cessão e formalizar junto à administradora. Um consultor da Central das Cartas pode acompanhar cada etapa desse processo.",
    postsRelacionados: ["vale-a-pena-vender-carta-contemplada", "quanto-vale-minha-carta-de-consorcio"],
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
    secoes: [
      {
        id: "taxas-cobradas-pela-administradora",
        titulo: "Taxas cobradas pela administradora",
        paragrafos: [
          "Além do valor combinado entre comprador e vendedor pela cessão da cota, a transferência de uma carta de consórcio contemplada pode envolver taxas cobradas diretamente pela administradora responsável pelo grupo — o tipo e o valor dessas taxas variam por administradora, e não existe um percentual único de mercado.",
        ],
      },
      {
        id: "taxa-de-transferencia-e-encargos",
        titulo: "Taxa de transferência de titularidade e encargos",
        paragrafos: [
          "É comum existir uma taxa de transferência de titularidade, cobrada para formalizar a substituição do participante original pelo novo comprador. Também pode haver, dependendo do contrato original, encargos relacionados à taxa de administração ainda não quitada ao longo das parcelas restantes.",
        ],
      },
      {
        id: "taxa-e-valor-da-negociacao-sao-diferentes",
        titulo: "Taxa da administradora e valor da negociação são coisas diferentes",
        paragrafos: [
          "Vale reforçar que essas taxas são diferentes do valor da negociação da carta em si (o que o comprador paga ao vendedor pela cota) — são dois valores separados, e ambos precisam entrar na conta de quem está avaliando se a compra compensa financeiramente.",
        ],
      },
      {
        id: "peca-o-detalhamento-por-escrito",
        titulo: "Peça o detalhamento por escrito antes de fechar negócio",
        paragrafos: [
          "Como os valores exatos dependem da administradora, do grupo e das condições específicas daquela carta, o caminho mais seguro é pedir, antes de fechar negócio, um detalhamento por escrito de todas as taxas envolvidas na transferência — nunca presumir que serão iguais às de outra negociação já feita antes.",
        ],
      },
    ],
    faq: [
      {
        pergunta: "Toda transferência de cota tem taxa de administradora?",
        resposta: "É comum existir uma taxa de transferência de titularidade, mas o tipo e o valor variam por administradora — não existe percentual único de mercado.",
      },
      {
        pergunta: "A taxa da administradora é o mesmo que o valor pago pela carta?",
        resposta: "Não, são dois valores separados: a taxa é cobrada pela administradora para formalizar a transferência, enquanto o valor da negociação é o que o comprador paga ao vendedor pela cota.",
      },
      {
        pergunta: "Posso ter encargos além da taxa de transferência?",
        resposta: "Dependendo do contrato original, pode haver encargos relacionados à taxa de administração ainda não quitada ao longo das parcelas restantes.",
      },
      {
        pergunta: "Como saber o valor exato das taxas antes de negociar?",
        resposta: "Pedindo, antes de fechar negócio, um detalhamento por escrito de todas as taxas envolvidas — os valores variam por administradora e por grupo, então não devem ser presumidos.",
      },
    ],
    conclusao:
      "A transferência de uma cota envolve dois valores separados: o que é pago ao vendedor pela cota e as taxas cobradas pela administradora. Pedir o detalhamento por escrito de ambos antes de fechar negócio é o que garante uma conta financeira completa e sem surpresa.",
    postsRelacionados: ["documentacao-necessaria-para-transferir-cota", "quanto-vale-minha-carta-de-consorcio"],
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
    secoes: [
      {
        id: "depende-do-que-voce-precisa",
        titulo: "Depende do que você precisa agora",
        paragrafos: [
          "Não existe uma resposta única para \"vale a pena vender?\" — depende do que o titular da carta precisa no momento e do que pretendia fazer com o crédito. Quem já tinha planejado usar o crédito para comprar o bem previsto normalmente ganha mais mantendo a carta; quem precisa de recurso imediato ou mudou de plano costuma se beneficiar mais de negociar a cota.",
        ],
      },
      {
        id: "quanto-ja-foi-pago",
        titulo: "Quanto já foi pago em relação ao saldo devedor",
        paragrafos: [
          "Um ponto a considerar é o quanto já foi pago em relação ao saldo devedor restante: quanto mais próximo o grupo estiver do fim do prazo (ou quanto maior a parcela já quitada), maior tende a ser a diferença entre o valor de crédito e o saldo devedor — o que costuma tornar a cota mais atrativa para negociação.",
        ],
      },
      {
        id: "tempo-ate-a-contemplacao",
        titulo: "O tempo que faltaria até a contemplação",
        paragrafos: [
          "Também vale considerar o tempo que faltaria para a contemplação, caso a pessoa optasse por não vender e seguir pagando até usar o crédito diretamente — em alguns casos esse prazo pode ser longo, dependendo do grupo e da forma de contemplação.",
        ],
      },
      {
        id: "converse-com-um-consultor",
        titulo: "Converse com um consultor sobre o seu caso específico",
        paragrafos: [
          "Antes de decidir, o mais seguro é conversar com um consultor sobre o cenário específico daquela carta: saldo devedor, prazo restante, condições da administradora e o que o titular pretende fazer com o valor da negociação. Não existe fórmula genérica que sirva para todas as cartas.",
        ],
      },
    ],
    faq: [
      {
        pergunta: "Sempre vale a pena vender uma carta contemplada?",
        resposta: "Não. Depende do que o titular precisa: quem já planejava usar o crédito para o bem previsto costuma ganhar mais mantendo a carta; quem precisa de recurso imediato costuma se beneficiar mais vendendo.",
      },
      {
        pergunta: "O que torna uma cota mais atrativa para venda?",
        resposta: "Quanto mais próximo o grupo estiver do fim do prazo, ou quanto maior a parcela já quitada, maior tende a ser a diferença entre o valor de crédito e o saldo devedor — o que costuma tornar a cota mais atrativa.",
      },
      {
        pergunta: "Vale considerar o tempo até a contemplação na decisão?",
        resposta: "Sim, se a pessoa optasse por não vender e seguir pagando, o tempo até a contemplação pode ser longo dependendo do grupo — isso entra na conta de custo-benefício de manter ou vender.",
      },
      {
        pergunta: "Existe uma fórmula única para decidir se vale vender?",
        resposta: "Não. O mais seguro é conversar com um consultor sobre o cenário específico da carta — saldo devedor, prazo restante e condições da administradora — em vez de aplicar uma regra genérica.",
      },
    ],
    conclusao:
      "Vender ou manter uma carta contemplada depende do objetivo do titular, de quanto já foi pago em relação ao saldo devedor e do tempo que faltaria até a contemplação. Um consultor pode avaliar o cenário específico antes de qualquer decisão.",
    postsRelacionados: ["quanto-vale-minha-carta-de-consorcio", "como-vender-sua-carta-contemplada"],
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
    secoes: [
      {
        id: "valor-de-negociacao-x-valor-de-credito",
        titulo: "Valor de negociação não é o mesmo que valor de crédito",
        paragrafos: [
          "O valor de negociação de uma carta de consórcio não é igual ao valor de crédito disponível — ele costuma refletir principalmente a diferença entre o crédito e o saldo devedor restante, mas também é influenciado por outros fatores, como o prazo que falta para o fim do grupo, a administradora responsável e a demanda por aquele tipo de bem no momento.",
        ],
      },
      {
        id: "saldo-devedor-baixo-x-alto",
        titulo: "Saldo devedor baixo x cota recém-contemplada",
        paragrafos: [
          "Uma cota com saldo devedor baixo em relação ao crédito (ou seja, com a maior parte das parcelas já paga) tende a ter uma diferença maior a favor de quem vende. Já uma cota recém-contemplada, com a maior parte das parcelas ainda por pagar, costuma ter uma diferença menor.",
        ],
      },
      {
        id: "calculo-simples-para-comecar",
        titulo: "Um cálculo simples para uma primeira ideia",
        paragrafos: [
          "Para ter uma primeira ideia, um cálculo simples é considerar o valor do crédito menos o saldo devedor — esse número dá um ponto de partida, mas não é o valor final de negociação, que também depende de condições específicas da administradora e do interesse de quem está comprando naquele momento.",
        ],
      },
      {
        id: "estimativa-x-proposta-final",
        titulo: "Estimativa inicial x proposta final do consultor",
        paragrafos: [
          "Na Central das Cartas, a calculadora na página de venda usa exatamente essa conta (crédito menos saldo devedor) para dar uma estimativa inicial. A proposta final, no entanto, sempre vem de uma análise completa feita por um consultor, considerando também administradora, grupo, prazo e liquidez de mercado.",
        ],
      },
    ],
    faq: [
      {
        pergunta: "O valor de crédito da carta é o valor que vou receber ao vender?",
        resposta: "Não. O valor de negociação costuma refletir a diferença entre o crédito e o saldo devedor restante, além de outros fatores como prazo, administradora e demanda de mercado.",
      },
      {
        pergunta: "Qual conta simples dá uma primeira estimativa?",
        resposta: "Valor do crédito menos o saldo devedor. É um ponto de partida, mas não o valor final — que depende de condições específicas da administradora e do interesse do comprador naquele momento.",
      },
      {
        pergunta: "Uma cota recém-contemplada vale menos na negociação?",
        resposta: "Costuma ter uma diferença menor a favor de quem vende, já que a maior parte das parcelas ainda está por pagar, comparado a uma cota com saldo devedor baixo.",
      },
      {
        pergunta: "A calculadora do site dá o valor final da minha carta?",
        resposta: "Ela dá uma estimativa inicial (crédito menos saldo devedor). O valor final sempre vem de uma análise completa feita por um consultor, considerando administradora, grupo, prazo e liquidez de mercado.",
      },
    ],
    conclusao:
      "O valor de uma carta de consórcio é a diferença entre crédito e saldo devedor, ajustada por prazo, administradora e demanda de mercado. A conta simples (crédito menos saldo devedor) dá uma estimativa inicial; o valor real de negociação exige uma análise completa de um consultor.",
    postsRelacionados: ["vale-a-pena-vender-carta-contemplada", "taxas-e-custos-na-transferencia-de-cota"],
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
    secoes: [
      {
        id: "carta-ja-contemplada",
        titulo: "Carta já contemplada: crédito garantido",
        paragrafos: [
          "Uma carta contemplada já tem o direito ao crédito garantido — foi sorteada ou venceu um lance —, o que costuma facilitar a negociação, já que o comprador sabe que pode usar o crédito assim que a cessão for aprovada pela administradora. Por isso, cartas contempladas costumam atrair mais interessados.",
        ],
      },
      {
        id: "cota-em-andamento",
        titulo: "Cota em andamento: ainda depende de sorteio ou lance",
        paragrafos: [
          "Uma cota em andamento (ainda não contemplada) também pode ser negociada, mas o comprador está assumindo uma posição no grupo que ainda depende de sorteio ou lance para ser contemplada — o que torna esse tipo de negociação mais específica, geralmente interessante para quem já entende bem como funciona o consórcio e está disposto a esperar ou dar lance.",
        ],
      },
      {
        id: "cota-em-andamento-tambem-tem-valor",
        titulo: "Cota em andamento também tem valor",
        paragrafos: [
          "Isso não significa que uma cota em andamento não tenha valor: dependendo de quanto já foi pago e das condições do grupo, ela pode ser uma opção interessante para quem quer entrar em um consórcio com parte do caminho já percorrido, geralmente com um investimento menor do que começar um grupo do zero.",
        ],
      },
      {
        id: "publico-diferente-para-cada-caso",
        titulo: "O público interessado muda entre os dois casos",
        paragrafos: [
          "O tipo de comprador interessado tende a variar entre os dois casos — por isso, ter curadoria e divulgação para o público certo faz diferença tanto para quem vende uma carta contemplada quanto para quem vende uma cota em andamento.",
        ],
      },
    ],
    faq: [
      {
        pergunta: "Carta contemplada vende mais rápido que cota em andamento?",
        resposta: "Costuma atrair mais interessados, já que o crédito está garantido e disponível assim que a cessão for aprovada. Cotas em andamento têm um público mais específico, disposto a esperar sorteio ou lance.",
      },
      {
        pergunta: "Vale a pena vender uma cota ainda não contemplada?",
        resposta: "Pode valer, dependendo de quanto já foi pago e das condições do grupo — costuma atrair quem quer entrar em um consórcio com parte do caminho já percorrido, com investimento menor que começar do zero.",
      },
      {
        pergunta: "O tipo de comprador é o mesmo para os dois casos?",
        resposta: "Não. O público interessado tende a variar entre carta contemplada e cota em andamento, por isso a curadoria e a divulgação para o público certo fazem diferença nos dois casos.",
      },
      {
        pergunta: "Uma cota em andamento é mais barata que uma carta contemplada?",
        resposta: "Geralmente sim, já que o comprador ainda assume o risco de esperar a contemplação — mas o valor final depende de quanto já foi pago e das condições específicas do grupo.",
      },
    ],
    conclusao:
      "Carta contemplada e cota em andamento atraem públicos diferentes: uma oferece crédito garantido, a outra um caminho mais barato para quem topa esperar. Curadoria e divulgação direcionada fazem diferença na venda dos dois tipos.",
    postsRelacionados: ["quanto-vale-minha-carta-de-consorcio", "o-que-avaliar-antes-de-entrar-em-um-consorcio-novo"],
    publicado: true,
  },
  {
    slug: "como-evitar-golpes-na-venda-de-cartas",
    titulo: "Como evitar golpes na venda de cartas",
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
    secoes: [
      {
        id: "golpe-do-pagamento-antecipado",
        titulo: "O golpe do pagamento antecipado",
        paragrafos: [
          "Quem está vendendo uma carta de consórcio também está exposto a riscos — não só quem compra. Um golpe comum é o \"comprador\" pedir para o vendedor antecipar algum pagamento (taxa, cadastro, documentação) antes de qualquer formalização real junto à administradora, prometendo fechar negócio rápido em troca.",
        ],
      },
      {
        id: "nunca-assine-fora-do-processo-oficial",
        titulo: "Nunca assine fora do processo oficial",
        paragrafos: [
          "Outro cuidado importante é nunca assinar nenhum documento de transferência ou cessão fora do processo oficial da administradora responsável pelo consórcio — qualquer formalização de venda de cota deve passar por ela, não apenas por um acordo verbal ou informal entre vendedor e comprador.",
        ],
      },
      {
        id: "desconfie-de-pressa-e-de-quem-evita-identificacao",
        titulo: "Desconfie de pressa excessiva e de quem evita se identificar",
        paragrafos: [
          "Vale também desconfiar de propostas com pressa excessiva (\"só pode fechar hoje\") ou de compradores que evitam confirmar a própria identidade e dados de contato — negociações sérias suportam bem verificação e um tempo razoável de análise.",
        ],
      },
      {
        id: "curadoria-reduz-o-risco",
        titulo: "Como a curadoria reduz esse risco",
        paragrafos: [
          "Ter curadoria e um consultor acompanhando a negociação — como no processo da Central das Cartas — ajuda a reduzir esse tipo de risco, já que a formalização segue sempre o caminho oficial junto à administradora responsável, e o pagamento ao vendedor acontece depois da conclusão desse processo, não antes.",
        ],
      },
    ],
    faq: [
      {
        pergunta: "Devo antecipar taxa ou cadastro para um comprador fechar rápido?",
        resposta: "Não. Esse é um golpe comum — nunca antecipe pagamento antes da formalização real junto à administradora, independente da promessa de rapidez.",
      },
      {
        pergunta: "Posso assinar um acordo informal com o comprador antes da administradora aprovar?",
        resposta: "Não é recomendado. Qualquer formalização de venda de cota deve passar pelo processo oficial da administradora, nunca apenas por acordo verbal ou informal entre as partes.",
      },
      {
        pergunta: "Que sinais indicam um comprador suspeito?",
        resposta: "Pressa excessiva para fechar (\"só pode ser hoje\") e recusa em confirmar identidade e dados de contato — negociações sérias suportam bem verificação e tempo razoável de análise.",
      },
      {
        pergunta: "Quando o vendedor recebe o pagamento em uma negociação segura?",
        resposta: "Depois da conclusão do processo oficial junto à administradora, não antes — é assim que funciona o acompanhamento da Central das Cartas.",
      },
    ],
    conclusao:
      "Quem vende também está exposto a golpes — principalmente pedidos de pagamento antecipado e acordos fora do processo oficial. Curadoria e acompanhamento profissional garantem que a formalização siga sempre o caminho oficial junto à administradora, protegendo o vendedor.",
    postsRelacionados: ["riscos-de-comprar-carta-contemplada-sem-curadoria", "documentacao-necessaria-para-transferir-cota"],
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
    secoes: [
      {
        id: "nao-existe-prazo-fixo",
        titulo: "Por que não existe um prazo fixo de venda",
        paragrafos: [
          "O tempo para vender uma carta de consórcio varia bastante e depende de mais de um fator — por isso a Central das Cartas evita prometer um prazo fixo (tipo \"vendemos em X dias\") que não seria real para todas as cartas.",
        ],
      },
      {
        id: "encontrar-comprador-interessado",
        titulo: "Encontrar um comprador para as condições daquela carta",
        paragrafos: [
          "Um dos fatores é encontrar um comprador interessado nas condições daquela carta específica (tipo de bem, valor de crédito, saldo devedor, administradora) — cartas com condições mais buscadas pelo mercado tendem a atrair interessados mais rápido.",
        ],
      },
      {
        id: "tempo-de-analise-da-administradora",
        titulo: "O tempo de análise da administradora",
        paragrafos: [
          "Outro fator é o tempo de análise de cadastro e aprovação da transferência pela própria administradora, que é uma etapa formal e não depende só do vendedor ou do comprador — esse prazo varia de administradora para administradora.",
        ],
      },
      {
        id: "documentacao-organizada-desde-o-inicio",
        titulo: "Documentação organizada desde o início economiza tempo",
        paragrafos: [
          "Ter a documentação da carta organizada desde o início — situação do saldo devedor, parcelas restantes, dados cadastrais — ajuda a não perder tempo depois que um comprador interessado aparece. É por isso que a análise inicial da Central das Cartas já levanta esses pontos assim que a carta é cadastrada.",
        ],
      },
    ],
    faq: [
      {
        pergunta: "Quanto tempo demora, em média, para vender uma carta?",
        resposta: "Não existe um prazo fixo — depende de encontrar um comprador para as condições daquela carta e do tempo de análise da administradora, que varia caso a caso.",
      },
      {
        pergunta: "Que tipo de carta vende mais rápido?",
        resposta: "Cartas com condições mais buscadas pelo mercado (tipo de bem, valor de crédito, saldo devedor, administradora) tendem a atrair interessados mais rápido.",
      },
      {
        pergunta: "A aprovação da administradora pode atrasar a venda?",
        resposta: "Sim, é uma etapa formal que não depende só do vendedor ou comprador, e o prazo varia de administradora para administradora.",
      },
      {
        pergunta: "Como reduzir o tempo entre encontrar um comprador e fechar a venda?",
        resposta: "Tendo a documentação organizada desde o início — saldo devedor, parcelas restantes, dados cadastrais — para não perder tempo assim que um comprador interessado aparece.",
      },
    ],
    conclusao:
      "O tempo de venda de uma carta varia conforme a demanda por aquelas condições específicas e o prazo de análise da administradora. Organizar a documentação desde o início é o que está sob controle do vendedor para acelerar o processo.",
    postsRelacionados: ["como-vender-sua-carta-contemplada", "quanto-vale-minha-carta-de-consorcio"],
    publicado: true,
  },
  {
    // Rascunho gerado automaticamente em 24/07/2026 (tarefa agendada de
    // blog). Ângulo novo: nenhum post existente cobre a decisão de entrar
    // em um consórcio novo (formação de grupo), só compra/venda de carta
    // já contemplada e cota em andamento. Sem números específicos —
    // conteúdo educativo sobre o que checar antes de assinar. Revisado e
    // aprovado pelo cliente em 27/07/2026.
    slug: "o-que-avaliar-antes-de-entrar-em-um-consorcio-novo",
    titulo: "Consórcio novo: o que avaliar",
    descricao:
      "Pontos que costumam pesar na decisão de entrar em um consórcio novo, antes de assinar contrato com qualquer administradora.",
    categoria: "Consórcio",
    publicadoEm: "2026-07-24",
    paragrafos: [
      "Entrar em um consórcio novo é uma decisão diferente de comprar uma carta já contemplada. Na carta contemplada, o crédito já está garantido e o comprador só espera a aprovação da transferência pela administradora. Em um grupo novo, o participante entra desde o início e depende de sorteio ou lance para ser contemplado — o que pode levar mais tempo, mas em geral custa menos para entrar. Entender essa diferença é o primeiro passo antes de decidir qual caminho faz mais sentido.",
      "Um ponto central é a taxa de administração: o percentual cobrado e a forma como ele é diluído ao longo do prazo variam de administradora para administradora, e não existe um padrão único de mercado. Antes de assinar, vale pedir uma simulação detalhada mostrando o valor da parcela mês a mês, não apenas o percentual anunciado isoladamente.",
      "O prazo do grupo também merece atenção: consórcio é um compromisso de médio ou longo prazo, e faz sentido avaliar se o valor da parcela é sustentável durante todo esse período — não só nos primeiros meses. Atrasos ou desistência ao longo do caminho costumam ter condições específicas, detalhadas no contrato.",
      "Vale entender também a política de lance daquele grupo — se existe lance livre, lance embutido ou lance fixo, e como funciona o fundo de reserva usado para cobrir eventuais inadimplências do grupo. Essas regras variam de administradora para administradora e de grupo para grupo, e influenciam diretamente a chance e o momento de contemplação.",
      "Por fim, é importante ler com atenção as regras de desistência: o que acontece se o participante quiser sair do grupo antes de ser contemplado, e em que condições os valores pagos são devolvidos. Essa informação deve constar formalmente no contrato — não deve ser assumida com base em conversa informal com o vendedor da cota.",
      "Um consultor da Central das Cartas pode ajudar a comparar as opções — consórcio novo, cota em andamento ou carta já contemplada — considerando o prazo e o objetivo de quem está decidindo, antes de qualquer contrato ser assinado.",
    ],
    secoes: [
      {
        id: "consorcio-novo-x-carta-contemplada",
        titulo: "Consórcio novo x carta já contemplada",
        paragrafos: [
          "Entrar em um consórcio novo é uma decisão diferente de comprar uma carta já contemplada. Na carta contemplada, o crédito já está garantido e o comprador só espera a aprovação da transferência pela administradora. Em um grupo novo, o participante entra desde o início e depende de sorteio ou lance para ser contemplado — o que pode levar mais tempo, mas em geral custa menos para entrar.",
        ],
      },
      {
        id: "taxa-de-administracao",
        titulo: "A taxa de administração merece atenção",
        paragrafos: [
          "Um ponto central é a taxa de administração: o percentual cobrado e a forma como ele é diluído ao longo do prazo variam de administradora para administradora, e não existe um padrão único de mercado. Antes de assinar, vale pedir uma simulação detalhada mostrando o valor da parcela mês a mês, não apenas o percentual anunciado isoladamente.",
        ],
      },
      {
        id: "prazo-do-grupo",
        titulo: "O prazo do grupo é um compromisso de longo prazo",
        paragrafos: [
          "O prazo do grupo também merece atenção: consórcio é um compromisso de médio ou longo prazo, e faz sentido avaliar se o valor da parcela é sustentável durante todo esse período — não só nos primeiros meses. Atrasos ou desistência ao longo do caminho costumam ter condições específicas, detalhadas no contrato.",
        ],
      },
      {
        id: "politica-de-lance-e-fundo-de-reserva",
        titulo: "Política de lance e fundo de reserva",
        paragrafos: [
          "Vale entender também a política de lance daquele grupo — se existe lance livre, lance embutido ou lance fixo, e como funciona o fundo de reserva usado para cobrir eventuais inadimplências do grupo. Essas regras variam de administradora para administradora e de grupo para grupo, e influenciam diretamente a chance e o momento de contemplação.",
        ],
      },
      {
        id: "regras-de-desistencia",
        titulo: "Leia com atenção as regras de desistência",
        paragrafos: [
          "Por fim, é importante ler com atenção as regras de desistência: o que acontece se o participante quiser sair do grupo antes de ser contemplado, e em que condições os valores pagos são devolvidos. Essa informação deve constar formalmente no contrato — não deve ser assumida com base em conversa informal com o vendedor da cota.",
        ],
      },
    ],
    faq: [
      {
        pergunta: "Entrar em um consórcio novo custa menos que comprar carta contemplada?",
        resposta: "Em geral custa menos para entrar, mas depende de sorteio ou lance para ser contemplado, o que pode levar mais tempo — é uma troca entre custo de entrada e tempo de espera.",
      },
      {
        pergunta: "O percentual da taxa de administração é padrão entre operadoras?",
        resposta: "Não. Varia de administradora para administradora — vale pedir uma simulação detalhada mostrando o valor da parcela mês a mês antes de assinar.",
      },
      {
        pergunta: "O que verificar sobre a política de lance do grupo?",
        resposta: "Se existe lance livre, embutido ou fixo, e como funciona o fundo de reserva do grupo — essas regras influenciam diretamente a chance e o momento de contemplação.",
      },
      {
        pergunta: "Recebo de volta o que já paguei se desistir do consórcio?",
        resposta: "As regras de devolução em caso de desistência devem constar formalmente no contrato — não devem ser assumidas com base em conversa informal, e vale ler com atenção antes de assinar.",
      },
    ],
    conclusao:
      "Entrar em um consórcio novo exige avaliar taxa de administração, prazo do grupo, política de lance e regras de desistência — tudo isso deve estar formalizado no contrato, não assumido por conversa informal. Um consultor pode ajudar a comparar essa opção com carta contemplada ou cota em andamento antes de qualquer assinatura.",
    postsRelacionados: ["consorcio-ou-financiamento-qual-escolher", "carta-contemplada-ou-em-andamento-qual-vende-mais"],
    publicado: true,
  },
  {
    // Rascunho gerado automaticamente em 25/07/2026 (tarefa agendada de
    // blog). Ângulo novo: nenhum post existente compara consórcio com
    // financiamento — todos os posts atuais falam de compra/venda de
    // carta contemplada ou funcionamento interno do consórcio, mas não
    // dessa dúvida comum de quem ainda está decidindo qual caminho seguir
    // pra adquirir um bem. Conteúdo educativo, sem citar juros, taxas ou
    // prazos específicos de nenhuma instituição — só o mecanismo geral
    // (conhecido e regulado) de cada modalidade. Revisado e aprovado pelo
    // cliente em 27/07/2026.
    slug: "consorcio-ou-financiamento-qual-escolher",
    titulo: "Consórcio ou financiamento",
    descricao:
      "Entenda as diferenças entre entrar em um consórcio e fazer um financiamento, e o que costuma pesar na hora de escolher entre os dois.",
    categoria: "Consórcio",
    publicadoEm: "2026-07-25",
    paragrafos: [
      "Quem está planejando adquirir um imóvel, veículo ou outro bem de maior valor costuma esbarrar na mesma dúvida: entrar em um consórcio ou fazer um financiamento? São duas formas de crédito com lógicas bem diferentes, e entender essa diferença ajuda mais do que comparar só o valor da parcela anunciada.",
      "No consórcio, não há cobrança de juros — o custo principal é a taxa de administração, cobrada pela administradora do grupo, além de eventual seguro. Em contrapartida, o acesso ao crédito não é imediato: só acontece quando o participante é contemplado, por sorteio ou por lance, o que pode levar tempo variável dependendo do grupo.",
      "No financiamento, o crédito costuma ser liberado logo após a aprovação e o pagamento da entrada, o que resolve a questão do tempo. Em troca, o financiamento embute juros e outros encargos definidos pela instituição financeira, que tendem a tornar o custo total mais alto ao longo do prazo — variando conforme a taxa contratada e as condições de cada instituição.",
      "Existe ainda um caminho intermediário: comprar uma carta de consórcio já contemplada de outra pessoa. Isso dá acesso ao crédito sem esperar pelo sorteio ou lance — de forma parecida com o financiamento nesse ponto —, mas o custo segue a lógica do consórcio (saldo devedor da cota e taxa de administração), e não a de juros bancários. Por isso vale considerar essa opção antes de descartar o consórcio só pela questão do tempo de espera.",
      "Não existe uma resposta certa para todo mundo: a escolha depende do prazo disponível, da urgência em usar o bem e de quanto pesa o custo total esperado em cada alternativa. O caminho mais seguro é comparar simulações reais de consórcio e financiamento para o mesmo valor de crédito, e não decidir só com base em uma parcela isolada.",
      "Um consultor da Central das Cartas pode ajudar a comparar essas alternativas — consórcio novo, financiamento tradicional ou compra de carta já contemplada — considerando o prazo e o objetivo de quem está decidindo.",
    ],
    secoes: [
      {
        id: "duas-logicas-de-credito-diferentes",
        titulo: "Duas lógicas de crédito diferentes",
        paragrafos: [
          "Quem está planejando adquirir um imóvel, veículo ou outro bem de maior valor costuma esbarrar na mesma dúvida: entrar em um consórcio ou fazer um financiamento? São duas formas de crédito com lógicas bem diferentes, e entender essa diferença ajuda mais do que comparar só o valor da parcela anunciada.",
        ],
      },
      {
        id: "como-funciona-o-consorcio",
        titulo: "Como funciona o consórcio",
        paragrafos: [
          "No consórcio, não há cobrança de juros — o custo principal é a taxa de administração, cobrada pela administradora do grupo, além de eventual seguro. Em contrapartida, o acesso ao crédito não é imediato: só acontece quando o participante é contemplado, por sorteio ou por lance, o que pode levar tempo variável dependendo do grupo.",
        ],
      },
      {
        id: "como-funciona-o-financiamento",
        titulo: "Como funciona o financiamento",
        paragrafos: [
          "No financiamento, o crédito costuma ser liberado logo após a aprovação e o pagamento da entrada, o que resolve a questão do tempo. Em troca, o financiamento embute juros e outros encargos definidos pela instituição financeira, que tendem a tornar o custo total mais alto ao longo do prazo — variando conforme a taxa contratada e as condições de cada instituição.",
        ],
      },
      {
        id: "caminho-intermediario-carta-contemplada",
        titulo: "O caminho intermediário: comprar uma carta já contemplada",
        paragrafos: [
          "Existe ainda um caminho intermediário: comprar uma carta de consórcio já contemplada de outra pessoa. Isso dá acesso ao crédito sem esperar pelo sorteio ou lance — de forma parecida com o financiamento nesse ponto —, mas o custo segue a lógica do consórcio (saldo devedor da cota e taxa de administração), e não a de juros bancários.",
        ],
      },
      {
        id: "como-decidir",
        titulo: "Como decidir entre as três opções",
        paragrafos: [
          "Não existe uma resposta certa para todo mundo: a escolha depende do prazo disponível, da urgência em usar o bem e de quanto pesa o custo total esperado em cada alternativa. O caminho mais seguro é comparar simulações reais de consórcio e financiamento para o mesmo valor de crédito, e não decidir só com base em uma parcela isolada.",
        ],
      },
    ],
    faq: [
      {
        pergunta: "Consórcio tem juros como o financiamento?",
        resposta: "Não. O custo principal do consórcio é a taxa de administração, cobrada pela administradora, além de eventual seguro — diferente do financiamento, que embute juros bancários.",
      },
      {
        pergunta: "Qual opção dá acesso ao crédito mais rápido?",
        resposta: "O financiamento costuma liberar o crédito logo após aprovação e entrada. No consórcio, o acesso depende de contemplação por sorteio ou lance. Comprar uma carta já contemplada também dá acesso imediato, sem esperar sorteio.",
      },
      {
        pergunta: "Comprar carta contemplada é igual a fazer um financiamento?",
        resposta: "Parecido no tempo de acesso ao crédito, mas o custo segue a lógica do consórcio (saldo devedor da cota e taxa de administração), não a de juros bancários do financiamento.",
      },
      {
        pergunta: "Como comparar consórcio e financiamento de forma justa?",
        resposta: "Comparando simulações reais para o mesmo valor de crédito, considerando prazo, urgência e custo total esperado — não decidindo só com base em uma parcela isolada.",
      },
    ],
    conclusao:
      "Consórcio, financiamento e compra de carta contemplada seguem lógicas de custo e tempo diferentes. A escolha certa depende do prazo disponível e da urgência em usar o bem — por isso vale comparar simulações reais antes de decidir, e não só a parcela anunciada.",
    postsRelacionados: ["o-que-avaliar-antes-de-entrar-em-um-consorcio-novo", "como-comprar-uma-carta-de-consorcio-contemplada"],
    publicado: true,
  },
  {
    // Rascunho gerado automaticamente em 27/07/2026 (tarefa agendada de
    // blog). Ângulo novo: nenhum post existente compara consórcio de
    // imóvel com o de veículo — os posts atuais tratam de compra/venda de
    // carta contemplada e do funcionamento geral do consórcio, mas não da
    // diferença entre modalidades de bem. Conteúdo educativo e genérico
    // (mecanismo de reajuste e prazo, sem citar índice, percentual ou
    // prazo fixo de nenhuma administradora específica). publicado=false
    // até revisão humana.
    slug: "consorcio-de-imovel-ou-de-veiculo-diferencas",
    titulo: "Consórcio de imóvel x veículo",
    descricao:
      "Entenda as principais diferenças entre consórcio de imóvel e de veículo, e como isso pode influenciar a avaliação de uma carta contemplada.",
    categoria: "Consórcio",
    publicadoEm: "2026-07-27",
    paragrafos: [
      "Consórcio não é uma modalidade única: existe consórcio de imóvel, de veículo, de moto e de outros bens ou serviços, cada um com regras próprias definidas pela administradora e pelo grupo. Antes de comparar duas cartas contempladas ou de decidir entrar em um grupo novo, vale entender que imóvel e veículo seguem lógicas bastante diferentes em pontos centrais, como reajuste e prazo.",
      "Um dos pontos que mais diferencia as duas modalidades é a forma de reajuste do crédito e das parcelas ao longo do tempo. Consórcios de imóvel costumam ser corrigidos por um índice ligado ao setor da construção civil, enquanto consórcios de veículo costumam acompanhar o preço de mercado do bem (uma tabela de referência do próprio veículo). Isso significa que o valor de crédito de uma carta pode mudar de forma diferente conforme a modalidade — e o índice exato aplicado varia por administradora, por isso deve ser confirmado na documentação de cada grupo, não presumido.",
      "O prazo também costuma ser bem diferente entre as duas modalidades: grupos de consórcio de imóvel tendem a ter prazos mais longos, já que o valor de crédito costuma ser maior; grupos de veículo tendem a ter prazos mais curtos. Isso influencia diretamente o tempo que um participante pode esperar até a contemplação por sorteio, e também o horizonte de quem está comprando uma cota em andamento (ainda não contemplada).",
      "Para quem está avaliando uma carta já contemplada, essa diferença de modalidade também aparece na relação entre saldo devedor e parcelas restantes. Uma carta de imóvel contemplada há pouco tempo pode ter um número maior de parcelas pela frente simplesmente porque o grupo tem um prazo total mais longo — o que não é, por si só, bom nem ruim, mas precisa entrar na conta de quem está comparando duas cartas de modalidades diferentes.",
      "Outro ponto prático é a documentação: tanto para comprar quanto para vender uma carta, o que muda entre imóvel e veículo costuma ser o tipo de bem final vinculado ao crédito e as condições específicas da administradora daquele grupo — mas o processo de cessão de cota (levantar documentação, aprovação de cadastro do novo participante, assinatura do termo de cessão) segue a mesma lógica geral nas duas modalidades.",
      "Um consultor da Central das Cartas pode ajudar a comparar cartas contempladas de diferentes modalidades — considerando reajuste, prazo restante e saldo devedor de cada uma — para que a comparação não fique só no valor de crédito anunciado.",
    ],
    publicado: true,
  },
  {
    // Rascunho gerado automaticamente em 28/07/2026 (tarefa agendada de
    // blog). Ângulo novo: o post "carta-contemplada-ou-em-andamento" já
    // compara os dois tipos do lado de quem vende, e "o-que-avaliar-antes-
    // de-entrar-em-um-consorcio-novo" cobre quem entra num grupo do zero —
    // mas nenhum post trata especificamente do lado de quem quer COMPRAR
    // uma cota ainda não contemplada de outra pessoa (situação intermediária
    // entre carta contemplada e consórcio novo). Conteúdo educativo, sem
    // número ou estatística específica. publicado=false até revisão humana.
    slug: "comprar-cota-em-andamento-o-que-avaliar",
    titulo: "Comprar cota em andamento",
    descricao:
      "O que avaliar antes de comprar uma cota de consórcio ainda não contemplada de outra pessoa, e em que isso difere de comprar uma carta já contemplada.",
    categoria: "Compra de carta",
    publicadoEm: "2026-07-28",
    paragrafos: [
      "Além de comprar uma carta já contemplada ou entrar em um consórcio novo desde o início, existe um terceiro caminho: assumir a cota de outra pessoa que ainda não foi contemplada. Nesse caso, o comprador entra no lugar do participante original, seguindo no mesmo grupo, mas sem a garantia imediata de crédito — a contemplação continua dependendo de sorteio ou lance, exatamente como aconteceria com o titular anterior.",
      "A principal diferença em relação a comprar uma carta contemplada é o momento em que o crédito fica disponível. Numa carta contemplada, o direito ao crédito já existe e só depende da aprovação da transferência pela administradora. Numa cota em andamento, esse direito ainda não existe — o novo participante está, na prática, assumindo a posição de quem estava aguardando a vez no grupo, com todos os riscos e prazos que isso implica.",
      "Por outro lado, esse tipo de negociação costuma exigir um investimento inicial menor do que comprar uma carta já contemplada, já que o comprador não está pagando por um crédito garantido, e também menor do que começar um consórcio novo do zero, já que parte do caminho dentro do grupo já foi percorrida pelo participante anterior. Ainda assim, não existe uma regra fixa de quanto isso representa — depende de quanto já foi pago e das condições específicas daquele grupo.",
      "Antes de fechar esse tipo de negociação, vale levantar com a administradora as mesmas informações relevantes para qualquer cessão de cota: valor já pago, parcelas restantes, situação cadastral do grupo e eventuais pendências. Também vale entender a política de lance e sorteio daquele grupo específico — se há lance livre, embutido ou fixo, e como isso pode influenciar o tempo até a contemplação.",
      "Assim como na compra de uma carta contemplada, a formalização passa por análise de cadastro do novo participante pela administradora e pela assinatura de um termo que substitui o participante original. Nenhum acordo informal entre comprador e vendedor substitui essa etapa oficial.",
      "Um consultor da Central das Cartas pode ajudar a comparar as três opções — carta contemplada, cota em andamento ou consórcio novo — considerando o prazo, o valor disponível para investir e o quanto o comprador está disposto a esperar pela contemplação.",
    ],
    publicado: true,
  },
  {
    // Rascunho gerado automaticamente em 29/07/2026 (tarefa agendada de
    // blog). Ângulo novo: nenhum post existente trata da diferença entre
    // desistência formal (cancelamento, com devolução regulada pela
    // administradora) e venda/cessão da cota a outra pessoa — os posts
    // atuais sobre venda tratam de "vale a pena vender" e "quanto vale",
    // mas não da alternativa de simplesmente desistir. Conteúdo educativo
    // baseado em regra geral e conhecida da regulamentação de consórcios
    // no Brasil (direito de desistência, devolução vinculada ao encerramento
    // do grupo), sem citar prazo, percentual ou índice específico de
    // nenhuma administradora. publicado=false até revisão humana.
    slug: "desistir-ou-vender-cota-de-consorcio",
    titulo: "Desistir ou vender a cota?",
    descricao:
      "Entenda a diferença entre desistir formalmente de um consórcio e vender a cota para outra pessoa, e o que costuma pesar nessa escolha.",
    categoria: "Venda de carta",
    publicadoEm: "2026-07-29",
    paragrafos: [
      "Quem entrou em um consórcio e não quer mais continuar pagando tem, em geral, dois caminhos possíveis: pedir a desistência formal do grupo (também chamada de cancelamento) ou vender a cota para outra pessoa interessada, por meio da cessão. São dois processos diferentes, com prazos e resultados financeiros que não se equivalem, e vale entender essa diferença antes de decidir qual seguir.",
      "Na desistência, o participante comunica formalmente à administradora que não quer mais continuar no grupo e solicita a devolução dos valores pagos. A regulamentação geral de consórcios no Brasil garante esse direito, mas a devolução normalmente segue as regras do próprio grupo e do contrato — na prática, isso costuma significar receber o valor de volta apenas quando o grupo se encerra (ou em outra condição prevista em contrato), e não de forma imediata após o pedido.",
      "Já na venda da cota, o valor é combinado diretamente com o comprador interessado, e o recebimento acontece depois da formalização da cessão junto à administradora — que costuma ser bem mais rápida do que esperar o encerramento de todo o grupo. Em contrapartida, esse caminho depende de existir um comprador disposto a pagar o valor negociado, o que nem sempre acontece no momento em que o titular precisa do dinheiro.",
      "Por isso, a escolha entre os dois caminhos costuma depender principalmente da urgência: quem pode esperar o prazo de devolução ligado ao encerramento do grupo tende a se beneficiar mais da desistência formal, enquanto quem precisa do valor mais rápido geralmente encontra na venda da cota (contemplada ou em andamento) um caminho mais compatível com essa necessidade.",
      "Vale um cuidado prático: as regras exatas de devolução em caso de desistência — prazo, forma de correção do valor, eventuais descontos previstos em contrato — variam por administradora e devem ser confirmadas na documentação daquele grupo específico, nunca presumidas com base em outro consórcio já conhecido.",
      "Um consultor da Central das Cartas pode ajudar a comparar as duas alternativas para o caso específico do titular — considerando o tempo disponível, o valor já pago e as condições daquele grupo — antes de qualquer pedido formal ser feito à administradora.",
    ],
    publicado: true,
  },
  {
    // Rascunho gerado automaticamente em 30/07/2026 (tarefa agendada de
    // blog). Ângulo novo: nenhum post existente explica o mecanismo do
    // lance embutido — "como-funciona-lance-e-sorteio" trata da diferença
    // geral entre sorteio e lance, e "comprar-cota-em-andamento" cita o
    // termo de passagem, mas nenhum detalha como o lance embutido funciona
    // na prática (uso de parte do próprio crédito como lance, sem aporte
    // extra). Conteúdo educativo, baseado em mecanismo geral e conhecido
    // de consórcios no Brasil, sem citar percentual, prazo ou regra
    // específica de nenhuma administradora, e sem prometer resultado de
    // contemplação. publicado=false até revisão humana.
    slug: "lance-embutido-como-funciona",
    titulo: "Lance embutido: como funciona",
    descricao:
      "Entenda o que é o lance embutido no consórcio, como ele se diferencia do lance livre e o que isso muda no valor de crédito recebido.",
    categoria: "Consórcio",
    publicadoEm: "2026-07-30",
    paragrafos: [
      "Lance é a forma de antecipar a contemplação no consórcio, oferecendo um valor adiantado para concorrer a uma vaga além do sorteio mensal. Existem diferentes modalidades de lance, e uma das mais usadas é o lance embutido — que costuma gerar dúvida justamente por não exigir um aporte de dinheiro novo, como acontece no lance livre.",
      "No lance livre, o participante usa recursos próprios, fora do consórcio, para compor o valor do lance. Já no lance embutido, uma parte do próprio crédito contratado é usada como lance — ou seja, o participante abre mão de uma fatia do crédito que receberia para reforçar sua oferta e concorrer à contemplação antecipada.",
      "Na prática, isso significa que, se o lance embutido for usado e a contemplação acontecer por essa via, o valor de crédito liberado no final é menor do que o valor total contratado originalmente, já descontada a parcela usada como lance. Em compensação, o participante não precisa desembolsar dinheiro extra do próprio bolso para tentar antecipar a contemplação.",
      "O percentual máximo permitido para lance embutido, assim como as demais regras de participação, varia por administradora e por grupo — por isso deve ser confirmado diretamente no regulamento daquele consórcio específico, e não presumido com base em outro grupo. Usar lance embutido também não garante a contemplação: o valor ofertado ainda concorre com os lances de outros participantes do grupo naquele mês.",
      "Para quem está avaliando comprar uma carta já contemplada, essa informação também é relevante: se a cota foi contemplada por lance embutido, o valor de crédito vinculado a ela já reflete esse desconto — por isso o crédito disponível deve sempre ser confirmado na documentação da cota, e não apenas no valor total que constava no contrato original.",
      "Um consultor da Central das Cartas pode explicar as regras de lance embutido do grupo específico que você está avaliando, seja para entrar em um consórcio novo ou para entender o histórico de uma carta já contemplada.",
    ],
    publicado: true,
  },
  {
    // Ângulo novo (01/08/2026): nenhum post existente explica a composição
    // da parcela em si (fundo comum, taxa de administração, fundo de
    // reserva, seguro) — conteúdo educativo geral sobre como funciona um
    // consórcio, sem citar percentual específico (varia por administradora).
    slug: "para-onde-vai-a-parcela-do-consorcio",
    titulo: "Para onde vai a parcela do consórcio",
    descricao:
      "Entenda para que servem as partes que compõem a parcela do consórcio — fundo comum, taxa de administração, fundo de reserva e seguro — e por que elas existem.",
    categoria: "Consórcio",
    publicadoEm: "2026-08-01",
    paragrafos: [
      "Quem está avaliando entrar em um consórcio costuma olhar para dois números: o valor do crédito e o valor da parcela mensal. Mas a parcela em si não é um valor único e indivisível — ela costuma ser composta por partes diferentes, cada uma com uma função específica dentro do funcionamento do grupo.",
      "A maior parte da parcela vai para o fundo comum, que é o dinheiro reunido de todos os participantes do grupo e usado para contemplar, mês a mês, os créditos previstos no consórcio — seja por sorteio, seja por lance. É esse fundo comum que sustenta a lógica coletiva do consórcio: ninguém contrata um empréstimo individual, todos financiam a contemplação uns dos outros ao longo do tempo.",
      "Outra parte é a taxa de administração, cobrada pela administradora responsável por organizar o grupo, gerenciar as contemplações, cuidar da documentação e operar o consórcio dentro das regras do Banco Central. Diferente do fundo comum, esse valor não entra na conta de crédito do participante — é a remuneração da empresa pela gestão do grupo, geralmente diluída ao longo de todo o prazo do contrato.",
      "Também é comum existir um fundo de reserva, uma parcela menor destinada a cobrir eventuais inadimplências de outros participantes do grupo, protegendo o consórcio como um todo. Dependendo do contrato e da administradora, uma parte desse fundo pode ou não ser devolvida ao participante no encerramento do grupo — é um ponto que vale confirmar caso a caso, sem presumir.",
      "Muitos grupos também embutem um seguro na parcela, normalmente cobrindo situações como morte ou invalidez do participante, para que a cota continue sendo honrada mesmo diante de um imprevisto grave, sem deixar a dívida para os dependentes.",
      "Como a proporção entre essas partes varia por administradora e por modalidade de consórcio, o mais seguro — tanto para quem está entrando em um grupo novo quanto para quem está avaliando comprar uma carta já contemplada — é pedir o detalhamento completo da composição da parcela antes de decidir. Um consultor da Central das Cartas pode ajudar a interpretar esse detalhamento e esclarecer o que cada parte representa no caso específico.",
    ],
    publicado: false,
  },
  {
    // Rascunho gerado automaticamente em 03/08/2026 (tarefa agendada de
    // blog). Ângulo novo: nenhum post existente trata dos critérios de
    // elegibilidade de quem pode assumir uma cota como cessionário (pessoa
    // física x jurídica, análise de cadastro do comprador, cotitularidade).
    // Os posts sobre compra e documentação já mencionam a análise de
    // cadastro de passagem, mas nenhum foca especificamente em "quem pode
    // comprar". Conteúdo educativo, baseado em prática geral e conhecida de
    // cessão de cota em consórcios no Brasil, sem citar percentual, prazo
    // ou critério específico de nenhuma administradora. publicado=false
    // até revisão humana.
    slug: "quem-pode-comprar-carta-contemplada",
    titulo: "Quem pode comprar carta contemplada",
    descricao:
      "Veja quem pode assumir uma carta de consórcio contemplada como cessionário, e os requisitos gerais que a administradora costuma exigir na análise de cadastro.",
    categoria: "Compra de carta",
    publicadoEm: "2026-08-03",
    paragrafos: [
      "Quem está avaliando comprar uma carta de consórcio contemplada costuma pensar primeiro no valor da negociação e no crédito disponível — mas a compra não se resume ao acordo entre comprador e vendedor. Antes de qualquer cessão ser aprovada, a administradora responsável pelo grupo avalia se aquele comprador específico pode assumir a cota, e essa análise segue critérios próprios, que valem a pena conhecer antes de negociar.",
      "Em regra, tanto pessoa física maior de idade quanto pessoa jurídica regularizada podem ser cessionárias de uma cota de consórcio, desde que atendam às exigências cadastrais da administradora. Isso significa que, de forma geral, o mercado não restringe a compra a um perfil único — mas cada administradora e cada grupo podem ter condições próprias sobre quem pode assumir a posição do participante original.",
      "A análise de cadastro do comprador costuma ir além de confirmar identidade: a administradora avalia se o novo participante tem condições de continuar pagando as parcelas restantes até o fim do prazo, de forma parecida com uma análise de crédito. Documentos de identificação, CPF ou CNPJ regularizado e comprovação de dados pessoais costumam ser pedidos nessa etapa — mas a lista exata varia por administradora.",
      "É importante entender que ter o valor combinado com o vendedor não garante, por si só, a aprovação da cessão. Se o comprador tiver alguma restrição cadastral ou não atender aos critérios daquela administradora, a transferência pode ser recusada mesmo depois de as partes já terem acertado o valor da negociação — por isso essa análise deve ser levada em conta desde o início, não deixada para o fim do processo.",
      "Outra dúvida comum é se mais de uma pessoa pode assumir a cota em conjunto, dividindo a titularidade. Algumas administradoras permitem esse tipo de cotitularidade e outras não — é um ponto que precisa ser confirmado caso a caso, junto ao regulamento daquele grupo específico, e não deve ser presumido com base em outra negociação já feita antes.",
      "Um consultor da Central das Cartas pode ajudar a confirmar, antes de qualquer negociação avançar, se o perfil do comprador atende aos critérios da administradora responsável pela carta — reduzindo o risco de um acordo fechado informalmente não se concretizar na análise de cadastro.",
    ],
    publicado: false,
  },
  {
    // Rascunho gerado automaticamente em 04/08/2026 (tarefa agendada de
    // blog). Ângulo novo: espelha o post "quem-pode-comprar-carta-
    // contemplada" (elegibilidade do lado do comprador) mas nenhum post
    // existente trata da elegibilidade do lado de quem VENDE — cota
    // regularizada, cotitularidade e uso de procuração. Conteúdo educativo,
    // baseado em prática geral e conhecida de cessão de cota em consórcios
    // no Brasil, sem citar percentual, prazo ou critério específico de
    // nenhuma administradora. publicado=false até revisão humana.
    slug: "quem-pode-vender-carta-contemplada",
    titulo: "Quem pode vender carta contemplada",
    descricao:
      "Veja quem pode vender uma carta de consórcio contemplada, e as condições que a administradora costuma exigir antes de aprovar a cessão.",
    categoria: "Venda de carta",
    publicadoEm: "2026-08-04",
    paragrafos: [
      "Quem pode vender uma carta de consórcio contemplada é, em regra, o próprio titular que consta no contrato junto à administradora — pessoa física ou jurídica. Antes de anunciar a cota, porém, vale confirmar alguns pontos que costumam pesar na aprovação da cessão pela administradora, e que não dependem só do acordo entre vendedor e comprador.",
      "O primeiro ponto é a situação da própria cota: ela precisa estar regularizada, sem pendências de pagamento junto à administradora. Uma cota com parcelas em atraso pode ter a cessão recusada ou condicionada à quitação prévia dessas pendências, por isso é um dos primeiros itens que vale checar antes mesmo de procurar um comprador.",
      "Quando a cota tem mais de um titular — o que é comum em cotas contratadas em conjunto, por exemplo entre cônjuges ou sócios —, a venda costuma exigir a concordância formal de todos os cotitulares, não apenas de quem toma a iniciativa de negociar. A administradora tende a pedir essa anuência por escrito antes de dar andamento à cessão.",
      "Se o titular não puder comparecer pessoalmente para assinar a documentação da cessão, algumas administradoras aceitam que a venda seja formalizada por meio de procuração, desde que ela tenha poderes específicos para esse ato e atenda às exigências de reconhecimento daquela administradora. As regras exatas sobre esse tipo de procuração variam por administradora e devem ser confirmadas caso a caso, não presumidas.",
      "Vale notar que a análise feita pela administradora recai principalmente sobre o comprador (quem vai assumir as parcelas restantes), não sobre o vendedor — mas isso não dispensa o vendedor de ter a própria situação cadastral e a cota em ordem antes de iniciar a negociação, já que qualquer pendência do lado de quem vende também pode travar o processo.",
      "Um consultor da Central das Cartas pode confirmar, antes de anunciar a carta, se a cota está em condições de ser vendida e quais documentos serão pedidos no caso específico — evitando que a negociação avance com um comprador interessado e trave depois por uma pendência que poderia ter sido resolvida antes.",
    ],
    conclusao:
      "Vender uma carta contemplada parte de o titular confirmar que a cota está regularizada, reunir a anuência de eventuais cotitulares e, se for o caso, formalizar a procuração exigida pela administradora. Um consultor da Central das Cartas pode checar essa situação antes de a carta ser anunciada.",
    postsRelacionados: ["quem-pode-comprar-carta-contemplada", "como-vender-sua-carta-contemplada"],
    publicado: false,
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
