# Roadmap — Central das Cartas

Este documento acompanha, no dia a dia, o plano formal em
`Central_das_Cartas_Arquitetura_Roadmap.docx` (na pasta acima). Mesmo
princípio do projeto irmão (Cote Seu Plano): nenhuma fase entra sem
resultado mensurável da anterior, e nada que dependa de conta/dado real
fica implícito.

## Onde estamos (Fase 0, em andamento — 20/07/2026)

- Next.js 14 + TypeScript + Tailwind, mesma base do Cote Seu Plano.
- Paleta escolhida com o cliente: azul elétrico + ciano em gradiente
  (`#0B1F3A` → `#1D4ED8` → `#06B6D4`) — pesquisa de tendências 2026 mostrou
  que o azul "genérico" de fintech está saturado; o gradiente estrutural
  (não só detalhe) foge disso mantendo a sobriedade pedida no prompt.
- Marca (`LogoMark.tsx` + `src/app/icon.svg`): duas cartas sobrepostas com
  selo de verificação — reforça curadoria/segurança, um dos diferenciais
  centrais do produto. Usada no header e como favicon.
- Home institucional: hero, como funciona, tipos de consórcio (categorias
  genéricas: imóvel/veículo/moto/serviços), diferenciais, FAQ educativo,
  CTA final. Texto propositalmente genérico onde depende de dado real do
  cliente — nenhuma administradora parceira, taxa ou exemplo de carta foi
  inventado.
- Schema Prisma inicial: `Carta` (tipo, administradora, valor, status
  contemplada/não contemplada, status de publicação) e `Lead` (interesse
  em comprar/vender, funil básico) — escopo Fase 1 (MVP Marketplace).
- Dados de contato (WhatsApp, e-mail) lidos de variável de ambiente
  (`src/lib/config.ts`) — como ainda não existem, os componentes que
  dependem deles ficam ocultos em vez de mostrar dado falso.

## Bloqueador técnico conhecido (mesmo padrão do Cote Seu Plano)

`prisma generate` não roda dentro deste ambiente remoto: a rede aqui
bloqueia o download do engine da Prisma (`binaries.prisma.sh` retorna
403). Por isso `src/lib/prisma.ts` não type-checka neste ambiente — é a
única exceção conhecida (`tsc --noEmit` limpo em todo o resto do projeto,
confirmado). Isso se resolve sozinho ao rodar `npm install` (que já
executa `prisma generate` no `postinstall`) no terminal local do Windows,
ou automaticamente no build da Vercel (que tem acesso normal à internet).

**Ação pendente do cliente:** rodar, uma vez, no terminal local:
```
cd "OneDrive\Área de Trabalho\projtos claud cold\central-das-cartas-web"
npm install
```
Isso baixa `node_modules` (não veio nesta pasta de propósito — evita o
mesmo problema de trava do OneDrive com `node_modules` já documentado no
Cote Seu Plano) e gera o client do Prisma corretamente.

## Ponto crítico de decisão (ver seção 5 do roadmap .docx)

**Decidido (20/07/2026): Modelo A** — vitrine e geração de leads, com
fechamento/formalização da cessão de cota conduzido por um consultor
humano fora da plataforma, junto à administradora do consórcio. A
plataforma não processa assinatura eletrônica nem custódia de documento
sensível nesta fase — isso só entra na Fase 3, se fizer sentido, com nova
avaliação jurídica própria para esse momento. O schema Prisma atual já
reflete só o Modelo A.

## Próximos passos

1. Cliente roda `npm install` local (destrava Prisma e permite `npm run dev`).
2. ~~Cliente decide Modelo A ou B~~ — decidido (Modelo A, ver seção acima).
3. Cliente traz: lista real de administradoras parceiras, exemplo real de
   carta, contas (Vercel/Cloudflare/GA4/WhatsApp Business) — ver seção 12
   do roadmap .docx e a lista consolidada abaixo.
4. Com isso, seguimos pra cadastro de carta funcional (formulário +
   moderação de curadoria) e primeira leva de conteúdo real de blog/tipo de
   consórcio revisado com dado da administradora, fechando o MVP da Fase 1.

## Replicação do Cote Seu Plano (21/07/2026)

Pedido do cliente: replicar no Central das Cartas toda a arquitetura,
estrutura, SEO técnico, blog, captura/CRM de leads e documentação já
validados no Cote Seu Plano, adaptando ao negócio de compra/venda de cartas
de consórcio — sem fabricar dado (taxa, prazo, administradora específica)
que só existe quando o cliente trouxer material real, mesmo princípio já
registrado nesta pasta e no `ROADMAP.md` do projeto irmão.

### O que foi portado e adaptado

- **SEO técnico**: `robots.ts`, `sitemap.ts` dinâmico (rotas + posts do blog
  + páginas de tipo de consórcio), `Organization` JSON-LD no layout,
  `FAQPage`/`BreadcrumbList`/`Service` JSON-LD nas páginas de tipo e de blog,
  Twitter Card, preconnect/dns-prefetch para o GA4.
- **Blog** (`src/lib/posts.ts`): 6 artigos reais e genéricos sobre o
  funcionamento de cartas contempladas (o que é, sorteio x lance,
  documentação, riscos de negociar sem curadoria, como vender, taxas de
  transferência) — nenhuma taxa, prazo ou nome de administradora específica
  foi inventado; o texto sempre recomenda confirmar com um consultor caso a
  caso, mesmo padrão EEAT do Cote Seu Plano.
  Páginas `/blog` e `/blog/[slug]`.
- **Páginas pilares por tipo de consórcio** (`src/lib/tiposConsorcio.ts`):
  imóvel, veículo, moto, serviços — `/tipos` e `/tipos/[tipo]`, cada uma com
  conteúdo próprio, FAQ específico e posts relacionados (mesmo princípio de
  não duplicar texto genérico entre páginas, que o Google trata como
  conteúdo fino).
- **Captura de lead completa**: `src/types/lead.ts`, `src/lib/leadScoring.ts`
  (pontua VENDER um pouco acima de COMPRAR enquanto a oferta de carta for o
  gargalo do marketplace — decisão explícita, revisar com dado real depois),
  `src/lib/rateLimit.ts` (Upstash, fail-open sem config), `/api/leads`
  (honeypot + validação + rate limit + score), `src/lib/notifications.ts`
  (e-mail via Resend: aviso ao consultor + confirmação ao lead + aviso de
  negociação iniciada + lembrete de lead parado), `src/lib/whatsapp.ts`
  (aviso ao consultor via WhatsApp Business Cloud API).
- **CRM básico no schema Prisma**: model `Consultor` (equivalente a
  `Corretor`), e no `Lead`: `score`, `followUpEnviadoEm`, `consultorId`. O
  model `Carta` já existia (Fase 0) e não foi alterado.
- **Painel admin** (`/admin/leads`): mesma UI e mesmas proteções do Cote Seu
  Plano — Basic Auth fail-closed (`middleware.ts`), filtro por status,
  prioridade por score, formulário de atualização de status
  (`LeadStatusForm.tsx` + `actions.ts`).
- **Automação (cron)**: `/api/cron/follow-up` (lembrete de lead parado em
  NOVO há 30min) e `/api/cron/limpeza-lgpd` (apaga lead não fechado sem
  atualização há 24 meses) — ambos protegidos por `CRON_SECRET`, fail-closed.
- **Chat de IA Nível 1** (`ChatWidget.tsx` + `/api/chat` + `chatKnowledge.ts`):
  usa só o conteúdo já publicado (FAQ, tipos de consórcio, blog) como base;
  system prompt proíbe inventar taxa/saldo devedor/administradora específica
  e redireciona sempre para `/comprar`, `/vender` ou um consultor humano.
  Sem `ANTHROPIC_API_KEY`, mostra mensagem de fallback em vez de quebrar.
- **Google Analytics 4** (`GoogleAnalytics.tsx` + `trackEvent`): evento
  `generate_lead` disparado nos formulários de comprar/vender — mesmo KPI de
  conversão do Cote Seu Plano.
- **Páginas institucionais**: `/como-funciona` (institucional + como funciona
  + tipos de consórcio + diferenciais), `/contato` (WhatsApp/e-mail
  condicionais + atalho para os formulários).

### O que foi melhorado em relação à cópia direta

- **`LeadForm.tsx` único e reutilizável** para `/comprar` e `/vender` (o
  Cote Seu Plano tem um `CotacaoForm.tsx` fixo só para cotação) — evita
  duplicar toda a lógica de envio/honeypot/rate limit em dois arquivos quase
  idênticos.
- **`WhatsAppFlutuante` e `ChatWidget` condicionais ao WhatsApp já
  cadastrado** (`temWhatsApp()`), em vez de expor um número de teste como
  aconteceria copiando o Cote Seu Plano ao pé da letra — enquanto
  `NEXT_PUBLIC_WHATSAPP_NUMERO` não existir, esses componentes de contato
  direto simplesmente não aparecem, sem dado falso.
- **`marketplaceInfo.ts`** centraliza FAQ/diferenciais/como-funciona (a home
  antes duplicava esses arrays inline) — mesma fonte única de verdade usada
  na home, em `/como-funciona` e no chat, evitando divergência com o tempo.
- Lead scoring já nasce com um segundo eixo (tipo de interesse
  comprar/vender) que o Cote Seu Plano não precisa ter, por causa da
  natureza de marketplace bilateral do negócio.

### Pendências reais do cliente (nada disso foi fabricado)

| Pendência | Efeito enquanto não existir |
|---|---|
| `npm install` local (bloqueador de rede já documentado) | Prisma Client não gera neste ambiente remoto |
| Lista real de administradoras parceiras e exemplo real de carta | Conteúdo de blog/tipo de consórcio continua genérico, sem cases reais |
| `NEXT_PUBLIC_WHATSAPP_NUMERO` / `NEXT_PUBLIC_EMAIL_CONTATO` | Botão flutuante de WhatsApp e canais diretos em `/contato` ficam ocultos |
| `ADMIN_USER` / `ADMIN_PASSWORD` | Painel `/admin/leads` fica bloqueado (fail-closed) |
| `RESEND_API_KEY` + domínio verificado no Resend + `LEADS_NOTIFICATION_EMAIL` | Nenhum e-mail de notificação/confirmação é enviado |
| `WHATSAPP_BUSINESS_TOKEN` / `WHATSAPP_PHONE_NUMBER_ID` / `WHATSAPP_NOTIFICATION_NUMBER` | Sem aviso de novo lead via WhatsApp para o consultor |
| `UPSTASH_REDIS_REST_URL` / `TOKEN` | Rate limit do formulário de lead fica desativado (permite tudo) |
| `CRON_SECRET` + Cron Job configurado na Vercel | Follow-up automático e limpeza LGPD não rodam |
| `ANTHROPIC_API_KEY` | Chat mostra mensagem de fallback, sem responder de verdade |
| `NEXT_PUBLIC_GA4_ID` | Nenhum script de analytics carrega, sem medição de conversão |

Nenhuma dessas pendências bloqueia o site de funcionar — cada uma delas foi
projetada para ficar graciosamente desativada até existir, exatamente como
no Cote Seu Plano.

## Reposicionamento: consultoria completa, não só compra/venda (21/07/2026)

Pedido do cliente: o site comunicava a Central das Cartas só como um
"marketplace de compra e venda de carta contemplada". O reposicionamento
deixa claro que a empresa é uma **consultoria especializada em soluções de
consórcio**, com portfólio de 6 produtos/serviços — sem inventar nenhuma
taxa, prazo ou dado financeiro novo; a mudança é de amplitude de
comunicação, não de dado.

**Nova fonte única de verdade** (`src/lib/marketplaceInfo.ts` >
`PRODUTOS_SERVICOS`): Aquisição de Cartas de Consórcio, Venda de Cartas
Contempladas, Venda de Cartas em Andamento, Formação de Novos Consórcios,
Entrada em Grupos em Andamento, e Consultoria Especializada em Consórcios.
Os 3 primeiros linkam para `/vender` ou `/comprar` (formulário já existe); os
3 últimos linkam para `/contato`, porque ainda não existe um formulário de
lead dedicado a "formar consórcio novo" ou "entrar em grupo em andamento" —
criar esse formulário específico (com novo valor de `tipoInteresse` no
schema Prisma) é a pendência natural da próxima fase, não fabricada aqui.

**O que mudou:**
- Nova página `/servicos` apresentando os 6 produtos em detalhe, com
  `ItemList` de `Service` em JSON-LD, seção de diferenciais e CTA final —
  linkada no Header, Footer e sitemap.
- Home: hero reescrito ("Consultoria completa em consórcios..."), nova seção
  "Nossos produtos e serviços" logo após o hero, e CTA final redirecionada
  para `/servicos`.
- `DIFERENCIAIS` e `FAQ` reescritos para refletir a consultoria completa
  (antes só cobriam a negociação de carta contemplada).
- `/como-funciona`: parágrafo de abertura e metadata atualizados.
- `layout.tsx`: `<title>`, `description`, Open Graph/Twitter e
  `organizationJsonLd` atualizados para a nova descrição institucional.
- `chatKnowledge.ts` e o system prompt do chat (`api/chat/route.ts`) passaram
  a incluir os 6 produtos/serviços e a direcionar para `/servicos`/`/contato`
  além de `/comprar`/`/vender`.
- Footer: nova descrição institucional e link para `/servicos`.

**Atualização (mesmo dia): formulário dedicado para os 3 serviços consultivos.**
A pendência acima foi resolvida sem precisar migrar o banco — `tipoInteresse`
já era `String` simples no Prisma (não enum), então bastou ampliar o *union*
TypeScript:

- `src/types/lead.ts`: `TipoInteresse` ganhou `FORMAR_CONSORCIO`,
  `ENTRAR_GRUPO` e `CONSULTORIA`, mais dois mapas compartilhados
  (`LABEL_TIPO_INTERESSE` para exibição, `ACAO_TIPO_INTERESSE` para frases
  tipo "recebemos seu pedido para ...").
- `leadScoring.ts` e `api/leads/route.ts`: pesos e validação cobrindo os 3
  novos tipos.
- `notifications.ts`: os ternários fixos `VENDER`/senão-`COMPRAR` foram
  trocados por `ACAO_TIPO_INTERESSE`, então os e-mails automáticos já saem
  com o texto certo pros 5 tipos, não só 2.
- `LeadForm.tsx`: label do campo, placeholder e texto do botão agora vêm de
  mapas por tipo (`LABEL_MENSAGEM`/`PLACEHOLDER_MENSAGEM`/`LABEL_BOTAO`) em
  vez de um `if` só VENDER/COMPRAR.
- `/contato` passou a aceitar `?interesse=formar-consorcio|entrar-grupo|consultoria`
  (default `consultoria`) e renderiza o `LeadForm` já com o tipo certo, ao
  lado dos cards de WhatsApp/e-mail/comprar/vender que já existiam.
- `PRODUTOS_SERVICOS` em `marketplaceInfo.ts`: os 3 CTAs consultivos agora
  apontam para `/contato?interesse=...` em vez de `/contato` genérico.
- `admin/leads`: coluna "Interesse" mostra o label amigável
  (`LABEL_TIPO_INTERESSE`) em vez do valor cru do campo.

Com isso, os 6 produtos do reposicionamento têm captura de lead estruturada
de ponta a ponta — nenhum deles cai mais em uma página sem formulário.

## Pendência apontada pelo cliente (21/07/2026): domínio no GoDaddy

O cliente já tem o domínio registrado no GoDaddy e vai precisar apontá-lo
para o deploy (Vercel) quando chegarmos na fase de publicação — configuração
de DNS (registro A/CNAME) feita já com o site publicado na Vercel, não antes.
Fica registrado aqui como próximo passo de infraestrutura, não bloqueia o
desenvolvimento atual.

## Paridade visual/estrutural com o Cote Seu Plano (21/07/2026)

Pedido do cliente: o site ainda parecia "menos pronto" que o Cote Seu Plano.
Comparei arquivo por arquivo os dois projetos e portei o que realmente
faltava (sem inventar dado novo):

- **`globals.css`**: ajuste de legibilidade que o Cote Seu Plano já tinha
  (pedido real de cliente lá — texto difícil de ler no celular) nunca tinha
  sido portado — `font-weight: 600` no corpo do texto, `800` nos títulos.
- **`IconeBadge.tsx`** (novo componente compartilhado): badge com ícone em
  gradiente suave, mesmo efeito visual do Cote Seu Plano — lá era uma função
  solta dentro de `page.tsx`; aqui já nasce reutilizável (usado em Diferenciais
  na home, em `/servicos` e em `/como-funciona`, em vez de duplicar o JSX três
  vezes).
- **Seção "Sobre a Central das Cartas"** adicionada na home, entre o hero e
  "Nossos produtos e serviços" — o Cote Seu Plano tem uma seção assim na
  própria home; aqui esse texto só existia dentro de `/como-funciona`.
- **Seção "Nossos compromissos"** adicionada na home — mesmo raciocínio já
  registrado no Cote Seu Plano (17/07/2026): sem depoimento real de cliente
  ainda, a seção de confiança traz compromissos verificáveis da própria
  empresa em vez de fabricar avaliação/depoimento. Os 4 textos usados já
  existiam em algum lugar do site (FAQ, `/comprar`) — não é dado novo.
- **Brilho decorativo (blur) no hero** — mesmo efeito "glassmorphism" do
  Cote Seu Plano, com as cores do Central das Cartas (accent ciano + branco).
- **Ícones nos cards de "Diferenciais"** na home, `/servicos` e
  `/como-funciona`.

**O que continua deliberadamente fora** (decisão já tomada antes, não
esquecimento): páginas geográficas por cidade (`planos-de-saude/[cidade]` no
Cote Seu Plano) — o Central das Cartas é nacional, não regional como o Cote
Seu Plano no Rio de Janeiro; e uma seção "Principais administradoras" — o
Cote Seu Plano lista operadoras reais parceiras, e o Central das Cartas
ainda não tem essa lista real (ver tabela de pendências no início deste
arquivo). Adicionar essa seção sem dado real seria fabricar informação.

## Vitrine de cartas — concluída (21/07/2026)

O ROADMAP já apontava isto como o próximo passo real da Fase 1: o site se
chama "marketplace de cartas de consórcio", mas nenhuma tela lia ou gravava o
model `Carta` do Prisma — só existia no schema. Construído nesta rodada:

- `src/types/carta.ts` (novo): tipos espelhando o model `Carta` 1:1
  (`TipoConsorcio`, `StatusCarta`, `StatusPublicacao`, `CartaCompleta`,
  `CartaPublica` sem contato do vendedor, `NovaCartaInput`).
- `TIPO_CONSORCIO_LABEL`/`slugParaTipoConsorcio` movidos para
  `tiposConsorcio.ts` como fonte única (antes duplicado dentro de
  `LeadForm.tsx`).
- **`/admin/cartas`** (novo): lista todas as cartas com filtro por status de
  publicação, contador (total/publicadas/rascunho) e troca de status inline
  (`CartaStatusForm.tsx` + `actions.ts`, mesmo padrão de
  `admin/leads/LeadStatusForm.tsx`). Protegido automaticamente pelo Basic
  Auth do `middleware.ts` (matcher `/admin/:path*`), sem configuração extra.
- **`/admin/cartas/nova`** (novo): formulário de cadastro manual pelo
  consultor — toda carta nasce como `RASCUNHO` (nunca publica direto),
  reforçando o Modelo A: um humano confere os dados do vendedor antes de
  qualquer coisa ir para o site público.
- **`/vitrine`** (nova, pública): lista só cartas `PUBLICADA`, com filtro por
  tipo de consórcio; usa `select` explícito no Prisma para nunca puxar
  `vendedorNome`/`vendedorEmail`/`vendedorTelefone` para uma página pública.
  Estado vazio ("ainda não há cartas publicadas") é o esperado no início de
  operação, não um bug — a página já orienta a anunciar ou falar com um
  consultor nesse caso.
- **`/vitrine/[id]`** (nova, pública): detalhe de uma carta específica (só se
  `PUBLICADA`, `notFound()` caso contrário), com `LeadForm` já ligado à carta
  via a nova prop `cartaId` (o lead nasce com `cartaId` preenchido, então o
  consultor sabe exatamente qual oferta gerou o contato).
- Links adicionados no Header, Footer, sitemap.ts (páginas fixas + uma
  entrada por carta publicada) e em `/comprar` (atalho para quem já quer ver
  cartas em vez de preencher o formulário genérico primeiro).

## Pacote "Venda sua carta" premium (21/07/2026)

Cliente enviou um prompt detalhado pedindo uma seção premium de vendas,
focada 100% em quem quer vender a carta. Implementado em `/vender`:

- **Hero, timeline "Como funciona" (6 passos), diferenciais e chamada final**
  com o texto exato pedido pelo cliente (copy de marketing, não é dado
  factual que precise de verificação).
- **`COMO_FUNCIONA_VENDA` e `DIFERENCIAIS_VENDA`** (novos, em
  `marketplaceInfo.ts`) — versões específicas de venda, sem duplicar o
  conteúdo genérico da home.
- **Formulário estendido** (`LeadForm.tsx`, só quando `tipoInteresse=VENDER`):
  campos de administradora, valor da carta, valor do crédito, contemplada
  sim/não, saldo devedor, parcela atual e cidade. Esses dados viajam dentro
  de `mensagem` como texto estruturado — **não criei coluna nova no banco**
  porque isso exigiria migração do model `Carta`/`Lead` (mais uma rodada de
  `npx prisma migrate dev` que o cliente precisaria rodar localmente); fica
  documentado aqui como melhoria de Fase 2, quando fizer sentido promover
  esses campos para colunas dedicadas (e, aí sim, ligar a um `Carta` real via
  `/vitrine`).
- **`EstimadorValorCarta.tsx`** (novo componente): calculadora simples
  (crédito − saldo devedor), deixando claro que é só um ponto de partida
  ilustrativo, não uma proposta nem aconselhamento financeiro — a avaliação
  final sempre depende de análise completa por um consultor.
- **5 novos posts de blog** em `posts.ts`: "Vale a pena vender uma carta
  contemplada?", "Quanto vale minha carta de consórcio?", "Carta contemplada
  ou em andamento: qual vende mais?", "Como evitar golpes na venda de
  cartas" e "Quanto tempo demora para vender uma carta?" — mesmo padrão
  editorial já usado (sem inventar prazo, taxa ou estatística específica).

**Deliberadamente fora desta rodada** (não esquecimento):
- **Upload de documento no formulário** — o prompt pedia, mas não há nenhum
  provedor de armazenamento de arquivo configurado (S3, Vercel Blob etc.).
  Implementar isso "para inglês ver" sem storage real seria fabricar uma
  funcionalidade que não funciona de verdade. Por ora, a página orienta o
  vendedor a enviar documentos por WhatsApp/e-mail depois do formulário.
  Quando o cliente decidir o provedor, é uma peça isolada de adicionar.
- **Depoimentos/avaliações de clientes** — mesmo princípio já aplicado no
  resto do site: sem cliente real ainda, a seção de credibilidade reaproveita
  `COMPROMISSOS` (compromissos verificáveis da empresa) e o FAQ, não
  `Review`/`AggregateRating` fabricado.
- **"Indicadores de experiência"** (ex.: "+500 cartas negociadas") pedidos no
  prompt — não existem dados reais ainda para sustentar esse número.
- **CRM, chat com IA, WhatsApp, automação de e-mail, SEO técnico** — o prompt
  pedia como "recursos adicionais", mas todos já existem no site (painel
  `/admin/leads` faz o papel de CRM; `ChatWidget`/`chatKnowledge.ts`;
  `WhatsAppFlutuante`; `notifications.ts` dispara e-mail automático em cada
  etapa do funil; `robots.ts`/`sitemap.ts`/schema.org já implementados) — não
  precisavam ser reconstruídos.

## Vínculo com a Melhor Seguros (21/07/2026)

Cliente confirmou: "a Central das Cartas faz parte do grupo Melhor Seguros".
Adicionado no site:

- Rodapé (`Footer.tsx`): frase "Central das Cartas faz parte do grupo Melhor
  Seguros."
- Home (seção "Sobre"): mesma frase.
- `organizationJsonLd` em `layout.tsx`: `parentOrganization` apontando para
  "Grupo Melhor Seguros" (Schema.org).

Cliente chegou a mandar um link (@moreiraseguros), mas depois confirmou que
não era o perfil certo e pediu para retirar — removido. Link do Instagram
volta a ficar pendente: enquanto `NEXT_PUBLIC_INSTAGRAM_MELHORSEGUROS` não
existir no `.env`, o link some do rodapé em vez de apontar pro perfil
errado. Quando o cliente confirmar o @ certo, é preencher essa variável.

## Decisões de conteúdo recusadas (21/07/2026): depoimento, número e foto fabricados

Cliente pediu, em sequência: (1) inventar depoimentos/avaliações e um
indicador tipo "+500 cartas negociadas" mesmo sem cliente real, se
responsabilizando pelo conteúdo; (2) usar uma foto fictícia de "equipe" no
site. Recusei os dois — não é uma questão de estilo, é propaganda enganosa
para quem visita o site (o CDC trata isso como prática abusiva, e uma foto
de gente que não existe passada como "nossa equipe" engana o visitante sobre
quem ele vai negociar). Mantive o padrão já usado no resto do projeto:
compromissos reais e verificáveis em vez de depoimento, e o estilo de ícones
(`IconeBadge`) em vez de foto de equipe — o site não tem hoje nenhuma seção
de "foto da equipe" quebrada esperando imagem, então não havia nada a
substituir. Primeiro CNPJ informado pelo cliente (24355644000180) não bateu no
dígito verificador oficial. Cliente reenviou corrigido: 24.345.644/0001-80
— esse validou certinho e já está publicado no rodapé do site
(`config.ts` > `CNPJ`).

## Contas conectadas (21/07/2026)

- **Google Analytics 4**: cliente criou a propriedade "Central das Cartas"
  (guiado passo a passo pelo assistente). ID de medição `G-STR8GGZ13T`
  salvo em `.env` (`NEXT_PUBLIC_GA4_ID`) — o componente `GoogleAnalytics.tsx`
  já carrega o script automaticamente com essa variável preenchida.
- Criado o arquivo `.env` real (a partir de `.env.example`) — não existia
  ainda na pasta.
- **Banco de dados (Neon Postgres)**: criado o projeto "Central das Cartas"
  no Neon (mesma conta do Cote Seu Plano). `DATABASE_URL` real salva no
  `.env` e `npx prisma migrate dev --name init` rodado com sucesso — tabelas
  `Consultor`, `Carta` e `Lead` criadas. **Detalhe importante**: a string de
  conexão com pooler (`...-pooler.c-12.us-east-1.aws.neon.tech`) dava
  `P1001: Can't reach database server` ao rodar a migração — trocamos pela
  conexão DIRETA (sem "-pooler") e funcionou de primeira. Fica registrado
  para quando formos configurar a Vercel: pode ser necessário usar a direta
  lá também, ou investigar se é só uma limitação do `prisma migrate`
  especificamente (a documentação do Neon recomenda pooler para runtime e
  direta para migração).
  Ainda faltam: Resend (e-mail), WhatsApp Business Cloud API, Upstash (rate
  limit) e ADMIN_USER/ADMIN_PASSWORD.
- **Resend**: cliente já tem `RESEND_API_KEY` salva em `.env` (conta
  "recreiosolidario"), mas o domínio `centraldascartas.com` ainda não foi
  verificado — o plano grátis do Resend só permite 1 domínio por conta, e
  essa conta já usa o domínio do Recreio Solidário. Decisão pendente:
  assinar o Pro ($20/mês, permite mais domínios na mesma conta) ou criar
  uma conta Resend separada e gratuita só para a Central das Cartas.
  Enquanto isso não for resolvido, o envio de e-mail funciona só com o
  remetente de teste do Resend, não com "@centraldascartas.com".
- **WhatsApp Business Cloud API**: app "Central das Cartas" criado em
  developers.facebook.com, produto WhatsApp configurado. Salvos em `.env`:
  `WHATSAPP_BUSINESS_TOKEN` (token temporário de teste, válido ~24h),
  `WHATSAPP_PHONE_NUMBER_ID` (1192977750569827) e
  `WHATSAPP_NOTIFICATION_NUMBER` (5521983050601, número do cliente).
  **Pendências:** (1) o token é temporário — antes de ir pra produção,
  trocar por um permanente via System User (Etapa 3 do painel Meta,
  "Verificação da empresa"); (2) a Cloud API só entrega mensagem de texto
  livre se o destinatário já tiver iniciado conversa com o número comercial
  nas últimas 24h — o cliente precisa mandar um "oi" pro número de teste
  (+1 555 142-4200) pelo próprio WhatsApp pelo menos uma vez, ou o alerta de
  lead novo vai falhar silenciosamente (função já é fail-safe, só loga o
  erro, não derruba a criação do lead).

## Domínio, verificação de empresa e envs finais (22/07/2026)

- **Domínio apontado**: o site já estava publicado na Vercel desde a Fase 1
  (projeto `central-das-cartas-web-17nb`), mas o domínio próprio ainda não
  resolvia — o registro A do `@` no GoDaddy apontava para o "WebsiteBuilder"
  da própria GoDaddy (não para a Vercel), e o CNAME do `www` apontava de
  volta para `centraldascartas.com` (loop). Corrigido no GoDaddy: A `@` →
  `216.198.79.1`, CNAME `www` → `e5ca114d6869ab53.vercel-dns-017.com.`.
  Propagou em minutos — `centraldascartas.com` e `www.centraldascartas.com`
  resolvendo com "Valid Configuration" na Vercel e certificado HTTPS ativo.
  Atenção para o futuro: existe também um projeto Vercel antigo chamado
  `central-das-cartas-web` (sem sufixo) que **não** tem o domínio e não deve
  recebê-lo por engano — o domínio pertence a `central-das-cartas-web-17nb`.
- **Token do WhatsApp expirado**: confirmado via chamada à Graph API que o
  token temporário gerado em 21/07 expirou às 15h (PDT) do mesmo dia, como
  esperado (~24h de validade). O botão "Gerar token" no painel da Meta não
  responde a clique automatizado (proteção deles contra scripts) — precisa
  ser clicado manualmente pelo cliente sempre que expirar, enquanto não
  existir token permanente.
- **Verificação da empresa iniciada**: cliente enviou o formulário de
  verificação de empresa na Meta (Etapa 3) com o nome legal "Melhor
  Corretora de Seguros LTDA". O domínio pré-preenchido pela Meta
  (`melhorcorretoradeseguros.com`) não existe mais como site — trocado para
  `coteseuplano.com.br` antes de enviar. Status atual: "Em processamento"
  (2 a 10 dias úteis). Quando aprovada, permite trocar o token temporário
  por um permanente sem depender de clique manual repetido.
- **CRON_SECRET gerado**: valor aleatório gerado localmente (openssl rand
  hex 32) e salvo no `.env` e na Vercel — não dependia de conta externa.
- **Contato público preenchido**: `NEXT_PUBLIC_WHATSAPP_NUMERO` (mesmo
  número que já recebia notificação de lead, +55 21 98305-0601) e
  `NEXT_PUBLIC_EMAIL_CONTATO` (claudiomelhorseguros@gmail.com) confirmados
  pelo cliente e adicionados ao `.env` e à Vercel. Botão de WhatsApp, chat e
  seção de contato do site deixam de ficar ocultos.
- Redeploy disparado na Vercel para essas 3 variáveis novas entrarem em
  vigor em produção.

**Ainda pendente** (não resolvido nesta rodada): Instagram do grupo Melhor
Seguros (`NEXT_PUBLIC_INSTAGRAM_MELHORSEGUROS`), decisão do Resend (Pro vs.
conta separada), Upstash (rate limiting) e `ANTHROPIC_API_KEY` (chat de IA)
— todos exigem decisão ou conta do cliente.

## Upstash e chat de IA ativados (22/07/2026)

- **Upstash (rate limiting)**: decisão do cliente foi reaproveitar o mesmo
  banco Redis gratuito já usado no Cote Seu Plano (mesma conta Upstash),
  em vez de criar um banco separado. `UPSTASH_REDIS_REST_URL` e
  `UPSTASH_REDIS_REST_TOKEN` preenchidos no `.env` e na Vercel. O prefixo
  `ratelimit:leads` já isola as chaves por tipo de ação; o único risco aceito
  é uma pequena sobreposição de limite entre os dois sites para a mesma
  faixa de IP em poucos minutos — irrelevante na prática.
- **ANTHROPIC_API_KEY (chat de IA)**: reaproveitada a mesma chave da conta
  Anthropic já usada no Cote Seu Plano — uma API key não é presa a
  domínio/site, só a uso e faturamento da conta. Preenchida no `.env` e na
  Vercel.
- Redeploy de Produção disparado manualmente (commit `9d318a8`) para essas 2
  variáveis novas entrarem em vigor — concluído em 57s, servindo em
  `www.centraldascartas.com`.

**Ainda pendente**: Instagram do grupo Melhor Seguros
(`NEXT_PUBLIC_INSTAGRAM_MELHORSEGUROS`), e — assim que a verificação de
empresa da Meta for aprovada — trocar o token temporário do WhatsApp por um
permanente.

## Resend com domínio próprio, resolvido (22/07/2026)

- **Decisão do Resend**: em vez de assinar o Pro ou continuar limitado ao
  remetente de teste, criamos uma conta gratuita nova e dedicada
  (`karenpatriciacostamesquita@gmail.com`), já que a conta compartilhada
  "recreiosolidario" tinha atingido seu limite de 1 domínio grátis.
- Domínio `centraldascartas.com` adicionado e verificado nessa conta nova —
  DKIM, SPF e MX todos "Verified" (os registros já existiam no GoDaddy de
  uma tentativa anterior, verificação foi praticamente instantânea).
- Nova `RESEND_API_KEY` (sending access, restrita ao domínio) gerada,
  atualizada no `.env` e no Vercel (Production), com redeploy confirmado
  "Ready" em `www.centraldascartas.com`.
- Remetente `leads@centraldascartas.com` (já hardcoded em
  `src/lib/notifications.ts`) agora funciona de verdade — antes só o
  remetente de teste do Resend enviava e-mail.

## SEO técnico: blog com H2/FAQ/conclusão, replicado do Cote Seu Plano (29/07/2026)

Mesmo gap identificado e corrigido no projeto irmão: as páginas de post do
blog (`blog/[slug]/page.tsx`) tinham só H1 + parágrafos soltos, sem H2, sem
FAQ, sem conclusão, sem link para posts relacionados.

**Infra criada (replicada do Cote Seu Plano, adaptada às cores do projeto —
`primary`/`accent` já existiam no `tailwind.config.ts`, então os componentes
foram copiados sem alteração de classe):**
- `types/post.ts`: `SecaoPost` + campos opcionais `secoes?`, `faq?`,
  `conclusao?`, `postsRelacionados?` no `Post` — mesma migração incremental
  não-destrutiva (nenhum post quebra por não ter os campos novos).
- `src/components/FaqAccordion.tsx` e `src/components/TocSidebar.tsx` —
  copiados do Cote Seu Plano.
- `blog/[slug]/page.tsx` reescrito para renderizar `secoes` com H2 + índice
  lateral, FAQ em `<details>` + `FAQPage` schema (usando o `buildFaqJsonLd`
  que já existia em `lib/marketplaceInfo.ts`), seção "Conclusão" e "Leia
  também" com posts relacionados reais.

**Conteúdo**: os 14 posts com `publicado: true` foram reescritos com
`secoes`/`faq`/`conclusao`/`postsRelacionados`. Os 3 rascunhos com
`publicado: false` (`consorcio-de-imovel-ou-de-veiculo-diferencas`,
`comprar-cota-em-andamento-o-que-avaliar`, `desistir-ou-vender-cota-de-
consorcio`) ficaram de fora — vão receber o mesmo tratamento quando forem
aprovados e publicados, para não gastar esforço em conteúdo que ainda pode
mudar na revisão humana.

`tsc --noEmit` limpo após cada lote. Commits: `eb3f37e` (infra + 4 posts),
`ddc1c56` (+4), `eef01f5` (+4), `fda8f63` (últimos 2 — 14/14 concluído).
Nenhum dado fabricado — taxa, prazo e percentual seguem como no original
("varia por administradora, confirme com um consultor").

**Pendente**: publicar (`publicar-site.bat`), e depois replicar o mesmo
padrão para a Recreio Solidário — mas o código desse terceiro site não está
acessível nesta pasta de trabalho (só arquivos de prospecção de leads em
`apify-leads/`), então essa etapa depende de acesso ao repositório dele.

## Investigação do 404 em /o-que-e-carta-de-credito-contemplada (30/07/2026)

Retomando o achado de 29/07 (ver seção "Execução da tarefa agendada
`seo-indexacao-3-sites`" acima). Confirmado hoje, com dado novo:

- **Página existe no código publicado**: `git show 08bf10f:src/app/o-que-e-carta-de-credito-contemplada/page.tsx`
  (HEAD atual de `origin/main`) retorna o arquivo completo, 277 linhas,
  idêntico ao local. Ou seja, o código está no GitHub — não é um problema de
  commit não enviado.
- **404 continua ao vivo hoje** (30/07, um dia depois do achado original):
  fetch em `https://www.centraldascartas.com/o-que-e-carta-de-credito-contemplada`
  retorna a página padrão de "não encontrado" do Next.js — o mesmo
  comportamento de uma URL testada de propósito para não existir
  (`/pagina-que-nao-existe-teste-123`). Em contraste, `/rio-de-janeiro` e
  `/tipos/imovel` — rotas estáticas do mesmo tipo, no mesmo nível de
  `src/app/` — carregam normalmente em produção.
- **Conclusão**: não é um problema no código nem no repositório. O padrão
  (rota existe no código publicado, mas não é servida) aponta para a
  produção na Vercel estar servindo uma build/deployment anterior à criação
  dessa rota — ou porque o build daquele commit falhou silenciosamente na
  Vercel (limitação de ambiente para investigar isso por aqui: não há
  conector de Vercel disponível nesta sessão, e o domínio não responde a
  chamada direta do sandbox, só via fetch autorizado).

**Ação pendente do cliente** (só dá para resolver com acesso ao painel):
1. Abrir o projeto **`central-das-cartas-web-17nb`** (é esse que tem o
   domínio — não o projeto antigo sem sufixo, ver nota de 22/07 acima) no
   dashboard da Vercel.
2. Aba **Deployments** → localizar o deployment do commit `5767320` (ou o
   deployment de produção mais recente) e conferir se o build terminou com
   sucesso ou com erro.
3. Aba **Domains** → conferir se `www.centraldascartas.com` está de fato
   apontando (aliased) para o deployment de produção mais recente, ou se
   ficou preso em um deployment antigo.
4. Se houver erro de build, copiar o log de erro aqui para eu corrigir o
   código; se for só um alias desatualizado, promover manualmente o
   deployment mais recente para produção resolve sem precisar de mudança de
   código.

## Tarefa agendada `seo-indexacao-3-sites` (04/08/2026) — o 404 é mais amplo do que se sabia

Rodada de indexação de hoje (GSC, Inspeção de URL/teste em tempo real) achou
que o problema descrito acima **não está isolado em
`/o-que-e-carta-de-credito-contemplada`** — três dos quatro posts publicados
pelo commit `48292d8` (31/07, "publica 4 posts revisados") também retornam
**404 ao vivo hoje**, apesar de `publicado: true` no código:

- `/blog/comprar-cota-em-andamento-o-que-avaliar` (publicadoEm 28/07) — 404
- `/blog/desistir-ou-vender-cota-de-consorcio` (publicadoEm 29/07) — 404
- `/blog/lance-embutido-como-funciona` (publicadoEm 30/07) — 404
- `/blog/consorcio-de-imovel-ou-de-veiculo-diferencas` (publicadoEm 27/07) —
  **este carregou normalmente** (200), e teve indexação solicitada com
  sucesso no GSC.

Padrão: o post que funciona é o único publicado por um commit anterior a
`5767320` (28/07, a página pilar que já estava 404). Reforça a teoria já
registrada acima — produção presa num deployment/alias anterior a essa
leva de mudanças — e mostra que o impacto é maior do que 1 página: pelo
menos 4 URLs de conteúdo já revisado e aprovado estão fora do ar. Mesma
ação pendente do cliente listada acima (conferir Deployments/Domains na
Vercel do projeto `central-das-cartas-web-17nb`) resolve os 4 de uma vez,
provavelmente. Não solicitei indexação das 3 URLs 404 (a própria
ferramenta do Google recusa, corretamente — não adianta pedir indexação de
página que não carrega).
