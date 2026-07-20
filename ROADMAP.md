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
2. Cliente decide Modelo A ou B (bloqueador antes de qualquer fluxo de
   documento/pagamento real).
3. Cliente traz: lista real de administradoras parceiras, exemplo real de
   carta, contas (Vercel/Cloudflare/GA4/WhatsApp Business) — ver seção 12
   do roadmap .docx.
4. Com isso, seguimos pra API de leads (`/api/leads`, mesmo padrão do
   Cote Seu Plano) e cadastro de carta funcional, fechando o MVP da Fase 1.
