/**
 * Textos finais das jornadas comprar e vender (Muse, 22/12/2026,
 * frente-central/finais/02-JORNADA-COMPRAR-FINAL.md e 03-JORNADA-VENDER-FINAL.md).
 * Onde falta dado real, o marcador [A DEFINIR PELO RESPONSÁVEL] fica visível.
 */
export const A_DEFINIR = "[A DEFINIR PELO RESPONSÁVEL]";

/** Captação só abre depois do patch LGPD, da /privacidade e do banco em produção. */
export function captacaoAtiva(env: NodeJS.ProcessEnv = process.env): boolean {
  return env.NEXT_PUBLIC_CAPTACAO_CENTRAL_ATIVA === "1";
}

/** Controlador confirmado pelo fundador em 24/12/2026 (MCC #420, registro 8034507773), o mesmo da /privacidade. */
export const IDENTIFICACAO_CENTRAL =
  process.env.NEXT_PUBLIC_RAZAO_SOCIAL_CENTRAL || "MELHOR CORRETORA DE SEGUROS LTDA (CNPJ 24.345.644/0001-80)";

export const CTA_PRE_ATIVACAO = "Salve este conteúdo e acompanhe a Central — sem coleta de dados nesta fase.";

export type Jornada = {
  aviso: string;
  h1: string;
  subtitulo: string;
  ctaPos: string;
  microtexto: string;
  transparencia: string[];
  passos: string[];
  educativoTitulo: string;
  educativo: string[];
  educativoFecho?: string;
  formTitulo: string;
  formIntro: string;
  formMicrotexto: string;
  faq: { pergunta: string; resposta: string }[];
  rodapeLink: { href: string; texto: string };
};

export const JORNADA_COMPRAR: Jornada = {
  aviso: "Não somos administradora de consórcio. A cessão de cota/carta só vale com anuência/aprovação da administradora. Nunca pague antes da cessão formalizada. Nenhuma carta está anunciada neste momento: esta página cadastra o seu interesse para a lista de espera.",
  h1: "Procurando uma carta de consórcio contemplada?",
  subtitulo: "Conte o que você procura — segmento, faixa de crédito e entrada disponível. Nossa vitrine está em formação e hoje não temos cartas anunciadas: você entra na lista de espera e é avisado quando houver uma carta verificada na administradora e compatível com o seu objetivo. Sem custo para entrar ou sair da lista.",
  ctaPos: "Entrar na lista de espera",
  microtexto: "Sem compromisso. Sem promessa de contemplação ou de crédito — a liberação do crédito segue o contrato e as regras da administradora.",
  transparencia: [
    "Estoque atual: nenhuma carta anunciada (esta página é atualizada quando isso mudar).",
    "Como uma carta chega à vitrine: só após confirmação dos dados da cota direto na administradora (contemplação, saldo e parcelas restantes).",
    "Custo total, sempre por escrito: entrada + parcelas restantes + taxas da administradora. Nenhuma negociação avança sem essa conta.",
    "Seus dados: usados só para este aviso e para responder às suas mensagens, com o seu consentimento. Nunca vendemos dados.",
  ],
  passos: [
    "Você declara o que procura no formulário: segmento, faixa de crédito, entrada disponível, parcela máxima e prazo do seu objetivo.",
    "Você confirma o cadastro (confirmação no canal informado) e entra na lista de espera por segmento/faixa.",
    "A Central cruza seu interesse com cartas reais — somente cartas confirmadas na administradora entram na vitrine.",
    "Havendo compatibilidade, você recebe o aviso e, aceitando, todos os detalhes por escrito: administradora, crédito, entrada, parcelas restantes, taxas e custo total, com prazo de validade da informação.",
    "A negociação só avança formalmente: contrato de cessão + anuência/aprovação da administradora. Pagamentos, somente conforme o contrato e após a formalização.",
  ],
  educativoTitulo: "O que conferir antes de comprar qualquer carta",
  educativo: [
    "Extrato oficial da cota na administradora (contemplação, saldo devedor, parcelas restantes).",
    "Se a administradora é autorizada pelo Banco Central (Lei nº 11.795/2008).",
    "Regras de uso do crédito para o bem que você quer (documentação, garantias, prazo de uso).",
    "A conta completa: entrada (inclui o ágio negociado) + parcelas restantes + taxas de cessão = custo total.",
    "Sinais de golpe: pressa para pagar, preço sem extrato, recusa de confirmar na administradora.",
  ],
  formTitulo: "Entrar na lista de espera — comprar",
  formIntro: "Preencha com o que você procura (é uma declaração de interesse, não uma proposta nem uma reserva). Não pedimos CPF, documentos nem dados bancários nesta etapa.",
  formMicrotexto: "Ao enviar, você entra na lista de espera. Isso não reserva carta, não garante crédito e não cria nenhuma obrigação de compra.",
  faq: [
    { pergunta: "Vocês são uma administradora de consórcio?", resposta: "Não. Não somos administradora. Intermediamos o contato entre quem quer comprar e quem quer vender uma cota; a cessão só se formaliza com anuência/aprovação da administradora da cota." },
    { pergunta: "Vocês têm cartas disponíveis agora?", resposta: "Não temos cartas anunciadas neste momento. Trabalhamos com lista de espera por segmento e faixa, e só anunciamos carta após confirmar os dados na administradora." },
    { pergunta: "Comprar uma carta contemplada garante que recebo o crédito?", resposta: "Não. A contemplação da cota é uma etapa; a liberação do crédito segue o contrato e as regras da administradora, que podem incluir análise, documentação e garantias relativas ao bem." },
    { pergunta: "Quanto custa a carta?", resposta: "Não existe preço sem carta real. Quando houver uma carta verificada compatível, você recebe por escrito: administradora, valor do crédito, entrada, parcelas restantes, taxas e o custo total. Sem essa conta, não avance em nenhuma negociação — conosco ou com qualquer outro." },
    { pergunta: "O que é o ágio?", resposta: "É a diferença entre o valor de face da cota e o preço pedido por ela, por ela já estar contemplada. O ágio entra na entrada — por isso o que importa é o custo total, não só a entrada." },
    { pergunta: "Entrar na lista de espera custa algo ou me obriga a comprar?", resposta: "Não custa nada e não obriga a nada. Você pode sair a qualquer momento respondendo \"SAIR\"." },
    { pergunta: "Posso usar FGTS com carta para imóvel?", resposta: "O uso de FGTS em consórcio imobiliário segue regras próprias do FGTS e do contrato. Confirmamos a possibilidade no seu caso concreto, com a administradora, antes de você contar com esse valor. Não prometa a si mesmo esse uso sem a confirmação." },
    { pergunta: "Como me protejo de golpe?", resposta: "Nunca pague antes da cessão formalizada e aprovada pela administradora; exija o extrato oficial da cota; verifique se a administradora é autorizada pelo Banco Central; desconfie de pressa e de preço sem documento." },
    { pergunta: "Em quanto tempo serei atendido?", resposta: `Seu cadastro entra na fila da Central e o atendimento inicial é da Simone, nossa responsável inicial por esta operação. Prazo de primeiro contato: ${A_DEFINIR}. Não prometemos prazo de surgimento de carta — isso depende de oferta real verificada.` },
  ],
  rodapeLink: { href: "/vender", texto: "Tem uma cota para vender?" },
};

export const JORNADA_VENDER: Jornada = {
  aviso: "Não somos administradora de consórcio. A cessão de cota só vale com anuência/aprovação da administradora. Nenhuma cota é anunciada antes da confirmação dos dados na administradora, e nenhum valor é prometido antes dessa confirmação.",
  h1: "Tem uma cota de consórcio e quer vender?",
  subtitulo: "Cadastre sua cota para avaliação. Conferimos os dados direto na administradora antes de qualquer anúncio ou valor — cota não confirmada não é anunciada. O processo é formal do início ao fim: curadoria, confirmação, contrato de cessão e anuência da administradora.",
  ctaPos: "Cadastrar minha cota para avaliação",
  microtexto: `Sem promessa de valor ou de prazo de venda. As condições comerciais da intermediação são apresentadas por escrito antes de qualquer compromisso: ${A_DEFINIR}.`,
  transparencia: [
    "Nada é anunciado sem confirmação: administradora, contemplação e saldo da sua cota são conferidos na fonte oficial antes da publicação.",
    "Nenhum valor é prometido no cadastro: preço de cessão só existe depois da confirmação e é definido com você, por escrito. Faixa/ágio pretendido que você declarar é sua declaração, não avaliação da Central.",
    `Você não paga nada nesta etapa de cadastro/avaliação inicial — condições de intermediação, se houver, somente por escrito e antes de qualquer compromisso: ${A_DEFINIR}.`,
    "Seus dados: usados só para avaliar sua cota e falar com você sobre ela, com o seu consentimento. Nunca pedimos senha, documento ou dado bancário neste formulário.",
  ],
  passos: [
    "Você cadastra a cota no formulário com os dados que você declara (segmento, administradora, situação da cota, cidade/UF).",
    "Curadoria inicial: nossa equipe (atendimento inicial da Simone, responsável inicial da Central) confere se o cadastro está completo e fala com você.",
    "Confirmação na administradora: contemplação, saldo, parcelas restantes e regras de cessão são confirmados na administradora. Sem confirmação, a cota não é anunciada.",
    "Definição por escrito com você: condições da intermediação e preço pretendido são registrados por escrito antes de qualquer anúncio. Você aprova ou não anuncia.",
    "Anúncio e negociação: a cota entra na vitrine/lista de interessados compatíveis; surgindo comprador, a cessão é feita por contrato, com anuência/aprovação da administradora, e os pagamentos seguem o contrato formalizado.",
  ],
  educativoTitulo: "Suas opções reais",
  educativo: [
    "Continuar no grupo até a contemplação ou o fim do plano, conforme o contrato.",
    "Vender (ceder) a cota, com anuência da administradora — o caminho desta página.",
    "Cancelar conforme o contrato — sabendo que a devolução de valores de cota cancelada segue a Lei nº 11.795/2008 e o contrato (não é imediata nem integral em todos os casos).",
  ],
  educativoFecho: "Em qualquer caminho, o primeiro passo é o mesmo: extrato atualizado da cota na administradora. Decida com os números por escrito.",
  formTitulo: "Cadastrar cota para avaliação — vender",
  formIntro: "Preencha com os dados que você declara sobre a sua cota. Eles serão confirmados na administradora antes de qualquer anúncio. Não envie senha, documentos, dados bancários ou fotos de extrato por este formulário.",
  formMicrotexto: "Enviar não anuncia sua cota, não define preço e não cria obrigação de vender. A publicação só acontece após confirmação na administradora e sua aprovação por escrito.",
  faq: [
    { pergunta: "Vocês compram a minha cota?", resposta: `Não prometemos compra pela Central. Nosso papel declarado é intermediar a cessão a um comprador interessado, com confirmação na administradora e contrato formal. Se algum modelo de compra direta vier a existir, ele será descrito aqui por escrito antes de operar: hoje, não há modelo de compra direta definido — ${A_DEFINIR}.` },
    { pergunta: "Quanto vale a minha cota?", resposta: "Só é possível falar em valor depois de confirmar na administradora: contemplação, saldo devedor, parcelas restantes e regras de cessão. Qualquer valor fechado prometido antes dessa conferência — por nós ou por qualquer outro — é sinal de alerta." },
    { pergunta: "Quanto tempo leva para vender?", resposta: "Não há prazo garantido. A venda depende de existir comprador compatível e da formalização na administradora. Não usamos urgência falsa nem prometemos comprador." },
    { pergunta: "Vocês anunciam minha cota em quais condições?", resposta: `Somente após: (1) confirmação dos dados na administradora e (2) sua aprovação por escrito das condições e do preço pretendido. Condições comerciais da intermediação: ${A_DEFINIR}, sempre por escrito antes do anúncio.` },
    { pergunta: "Preciso pagar algo para cadastrar ou avaliar?", resposta: `O cadastro e a avaliação inicial não têm custo cobrado nesta página. Se houver qualquer custo de intermediação numa etapa futura, ele constará por escrito antes de qualquer compromisso: ${A_DEFINIR}.` },
    { pergunta: "Quais dados vocês confirmam na administradora?", resposta: "Contemplação, saldo da cota, parcelas restantes, taxa/regras de cessão e situação do grupo — sempre nos canais oficiais da administradora, a partir dos dados que você declarou." },
    { pergunta: "Posso desistir depois de cadastrar?", resposta: "Sim, a qualquer momento, respondendo \"SAIR\" ou pedindo a exclusão do cadastro. O cadastro não é contrato de venda." },
    { pergunta: "E se minha cota não estiver contemplada?", resposta: "Você pode cadastrar mesmo assim: cotas em andamento também podem ser cedidas, conforme o contrato e a anuência da administradora. A situação declarada é confirmada na conferência." },
  ],
  rodapeLink: { href: "/comprar", texto: "Quer comprar uma carta contemplada?" },
};
