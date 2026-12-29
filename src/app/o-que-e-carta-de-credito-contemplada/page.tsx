import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import { getPostBySlug } from "@/lib/posts";
import { SITE_URL } from "@/lib/config";
import { imagemOg } from "@/lib/compartilhamento";

// Página pilar nova, priorizada no relatório de SEO de 23/07/2026: "carta de
// crédito contemplada" tem 14.800 buscas/mês (vs. 1.600 de "carta de
// consórcio contemplada", termo já coberto pelo post
// o-que-e-carta-de-consorcio-contemplada). É o mesmo conceito com outro nome
// de busca — por isso esta página não repete o texto do post, ela explica o
// termo "carta de crédito" especificamente e linka o post para quem quiser
// aprofundar. Nenhum prazo, taxa ou nome de administradora foi inventado.

const title = "Carta de crédito contemplada: o que é e como funciona";
const description =
  "Entenda o que é uma carta de crédito contemplada, como ela se torna contemplada, o que dá para fazer com ela e os cuidados antes de negociar.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: `${SITE_URL}/o-que-e-carta-de-credito-contemplada`,
  },
  openGraph: {
    title,
    description,
    type: "article",
    locale: "pt_BR",
    siteName: "Central das Cartas",
    url: `${SITE_URL}/o-que-e-carta-de-credito-contemplada`,
    images: [imagemOg("og-guia", title)],
  },
  twitter: { card: "summary_large_image", images: [imagemOg("og-guia", title).url] },
};

const FAQ_PAGINA = [
  {
    pergunta: "Carta de crédito contemplada é a mesma coisa que carta de consórcio contemplada?",
    resposta:
      "Sim. São dois nomes usados para a mesma situação: uma cota de consórcio que já foi sorteada ou teve lance vencedor, dando ao contemplado o direito de usar o crédito.",
  },
  {
    pergunta: "Posso usar o crédito de qualquer forma?",
    resposta:
      "O crédito costuma estar vinculado ao segmento do grupo de consórcio (imóvel, veículo, moto ou serviços) e segue as regras específicas da administradora responsável. Antes de negociar, vale confirmar com um consultor ou diretamente com a administradora quais usos são permitidos para aquela carta.",
  },
  {
    pergunta: "Como faço para comprar uma carta de crédito contemplada?",
    resposta:
      "É possível buscar cartas disponíveis na vitrine da Central das Cartas ou falar com um consultor, que ajuda a entender as opções compatíveis com o seu objetivo e orça a negociação junto à administradora.",
  },
  {
    pergunta: "É seguro comprar uma carta de crédito contemplada de outra pessoa?",
    resposta:
      "A transferência de cota é um processo formal, previsto nas regras dos consórcios, mas exige atenção a documentação, saldo devedor e taxas. Por isso recomendamos negociar sempre com curadoria e acompanhamento de um consultor, em vez de fechar negócio direto sem verificação.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_PAGINA.map((item) => ({
    "@type": "Question",
    name: item.pergunta,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.resposta,
    },
  })),
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Início", item: SITE_URL },
    {
      "@type": "ListItem",
      position: 2,
      name: "Carta de crédito contemplada",
      item: `${SITE_URL}/o-que-e-carta-de-credito-contemplada`,
    },
  ],
};

export default function OQueECartaDeCreditoContempladaPage() {
  const postsRelacionados = [
    "o-que-e-carta-de-consorcio-contemplada",
    "como-comprar-uma-carta-de-consorcio-contemplada",
    "documentacao-necessaria-para-transferir-cota",
    "riscos-de-comprar-carta-contemplada-sem-curadoria",
  ]
    .map((slug) => getPostBySlug(slug))
    .filter((post): post is NonNullable<typeof post> => Boolean(post));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <Container className="py-16 sm:py-20">
        <Reveal>
          <nav className="text-sm text-slate-500">
            <Link href="/" className="hover:text-primary">
              Início
            </Link>
            {" / "}
            <span className="text-slate-700">Carta de crédito contemplada</span>
          </nav>

          <h1 className="mt-4 text-3xl font-bold text-primary md:text-4xl">{title}</h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-600">
            &ldquo;Carta de crédito contemplada&rdquo; é como muita gente se refere a uma
            cota de consórcio já contemplada — o mesmo conceito que, no site,
            também chamamos de carta de consórcio contemplada. Aqui explicamos
            o que ela é, como se torna contemplada e o que avaliar antes de
            comprar ou vender uma.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/comprar"
              className="inline-block rounded-md bg-brand-gradient px-8 py-3 text-lg font-semibold text-white hover:opacity-90"
            >
              Quero comprar
            </Link>
            <Link
              href="/vender"
              className="inline-block rounded-md border border-primary px-8 py-3 text-lg font-semibold text-primary hover:bg-primary hover:text-white"
            >
              Quero vender
            </Link>
            <Link
              href="/contato?interesse=consultoria"
              className="inline-block rounded-md border border-slate-300 px-8 py-3 text-lg font-semibold text-slate-700 hover:border-primary hover:text-primary"
            >
              Falar com um consultor
            </Link>
          </div>
        </Reveal>
      </Container>

      <div className="bg-slate-50">
        <Container className="py-12">
          <Reveal>
            <h2 className="text-2xl font-bold text-primary">Como uma carta se torna contemplada</h2>
            <div className="mt-4 max-w-2xl space-y-4 text-slate-600">
              <p>
                Todo mês, os grupos de consórcio realizam assembleias em que
                uma ou mais cotas são contempladas — por sorteio ou por lance
                (quando o participante oferece antecipar parte do pagamento
                para aumentar a chance de ser contemplado). A partir da
                contemplação, o titular passa a ter direito ao crédito
                correspondente ao valor da carta.
              </p>
              <p>
                É esse direito ao crédito — antes mesmo de ele ser usado —
                que pode ser negociado com outra pessoa, respeitando as regras
                da administradora responsável pelo grupo.
              </p>
            </div>
          </Reveal>
        </Container>
      </div>

      <Container className="py-12">
        <Reveal>
          <h2 className="text-2xl font-bold text-primary">
            O que dá para fazer com uma carta de crédito contemplada
          </h2>
          <div className="mt-4 max-w-2xl space-y-4 text-slate-600">
            <p>
              Quem já é o titular da carta pode usar o crédito para o
              segmento contratado (imóvel, veículo, moto ou serviços),
              seguindo as regras da administradora sobre prazos e
              documentação exigida.
            </p>
            <p>
              Quem ainda não tem uma carta contemplada pode negociar a compra
              de uma cota já contemplada de outra pessoa — uma forma de
              acessar o crédito sem esperar o próprio sorteio ou lance —, ou
              vender a própria carta para quem tem interesse em usar o
              crédito mais rápido.
            </p>
          </div>
        </Reveal>
      </Container>

      <div className="bg-slate-50">
        <Container className="py-12">
          <Reveal>
            <h2 className="text-2xl font-bold text-primary">Pontos de atenção antes de negociar</h2>
            <div className="mt-4 max-w-2xl space-y-4 text-slate-600">
              <p>
                Antes de fechar negócio, vale confirmar saldo devedor, valor
                das parcelas restantes, taxas de transferência cobradas pela
                administradora e a documentação exigida para formalizar a
                cessão de cota. Negociar sem essa verificação é o principal
                risco apontado por quem já passou por problemas nesse
                mercado.
              </p>
            </div>
          </Reveal>
        </Container>
      </div>

      <Container className="py-12">
        <Reveal>
          <h2 className="text-2xl font-bold text-primary">Perguntas frequentes</h2>
          <div className="mt-6 space-y-4">
            {FAQ_PAGINA.map((item) => (
              <div key={item.pergunta} className="rounded-lg border border-slate-200 p-6">
                <h3 className="font-semibold text-primary">{item.pergunta}</h3>
                <p className="mt-2 text-slate-600">{item.resposta}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>

      {postsRelacionados.length > 0 && (
        <div className="bg-slate-50">
          <Container className="py-12">
            <Reveal>
              <h2 className="text-2xl font-bold text-primary">Leia também</h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {postsRelacionados.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="rounded-lg border border-slate-200 bg-white p-6 hover:border-primary"
                  >
                    <span className="text-xs font-semibold uppercase tracking-wide text-accent-dark">
                      {post.categoria}
                    </span>
                    <h3 className="mt-2 font-semibold text-primary">{post.titulo}</h3>
                    <p className="mt-2 text-sm text-slate-600">{post.descricao}</p>
                  </Link>
                ))}
              </div>
            </Reveal>
          </Container>
        </div>
      )}

      <div className="bg-brand-gradient">
        <Container className="py-14">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-white md:text-3xl">
              Quer comprar ou vender uma carta de crédito contemplada?
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-white/80">
              Curadoria e acompanhamento especializado, do primeiro contato à formalização.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/comprar"
                className="inline-block rounded-md bg-white px-8 py-3 text-lg font-semibold text-primary hover:bg-slate-100"
              >
                Começar agora
              </Link>
              <Link
                href="/contato?interesse=consultoria"
                className="inline-block rounded-md border border-white/50 px-8 py-3 text-lg font-semibold text-white hover:bg-white/10"
              >
                Falar com um consultor
              </Link>
            </div>
          </div>
        </Container>
      </div>
    </>
  );
}
