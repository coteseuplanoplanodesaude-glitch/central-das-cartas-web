import Link from "next/link";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import { temWhatsApp, WHATSAPP_NUMERO } from "@/lib/config";

const COMO_FUNCIONA = [
  { titulo: "Busque ou cadastre", desc: "Compradores buscam por tipo, valor e administradora. Vendedores cadastram a carta em poucos passos." },
  { titulo: "Compare oportunidades", desc: "Veja detalhes de cada carta e compare condições antes de avançar." },
  { titulo: "Fale com um consultor", desc: "Um especialista tira dúvidas e conduz a negociação com segurança." },
  { titulo: "Formalize com a administradora", desc: "A cessão de cota é formalizada junto à administradora responsável pelo consórcio." },
];

const TIPOS_CONSORCIO = [
  { nome: "Imóvel", desc: "Cartas para aquisição de imóvel residencial ou comercial." },
  { nome: "Veículo", desc: "Cartas de consórcio de carro." },
  { nome: "Moto", desc: "Cartas de consórcio de motocicleta." },
  { nome: "Serviços", desc: "Cartas de consórcio de serviços." },
];

const DIFERENCIAIS = [
  { titulo: "Curadoria", texto: "Cartas verificadas antes de entrarem no marketplace." },
  { titulo: "Segurança documental", texto: "Fluxo pensado para proteger seus dados e documentos." },
  { titulo: "Atendimento especializado", texto: "Consultores acompanham a negociação do início ao fim." },
  { titulo: "Transparência", texto: "Condições da carta visíveis antes de qualquer contato." },
];

const FAQ = [
  {
    pergunta: "O que é uma carta de consórcio contemplada?",
    resposta:
      "É a cota de um consórcio que já foi sorteada ou teve lance vencedor, dando ao contemplado o direito ao crédito — antes de usar esse crédito, a cota pode ser negociada com outra pessoa, respeitando as regras da administradora.",
  },
  {
    pergunta: "A Central das Cartas é a administradora do consórcio?",
    resposta:
      "Não. A Central das Cartas conecta quem quer comprar e quem quer vender uma carta. A formalização da transferência é feita junto à administradora responsável por aquele consórcio, seguindo as regras dela.",
  },
  {
    pergunta: "É seguro comprar uma carta contemplada de terceiros?",
    resposta:
      "A transferência de cota é um processo formal e previsto nas regras dos consórcios, mas exige atenção a documentação e taxas. Por isso a Central das Cartas oferece curadoria e acompanhamento de um consultor durante a negociação.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <div className="relative overflow-hidden bg-brand-gradient">
        <Container className="relative py-20 sm:py-28">
          <Reveal>
            <section className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-wide text-accent-light">
                centraldascartas.com
              </p>
              <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl">
                Compre e venda cartas de consórcio com segurança
              </h1>
              <p className="mx-auto mt-5 max-w-2xl text-lg text-white/80">
                Marketplace de cartas contempladas e não contempladas, com curadoria e
                acompanhamento especializado do início ao fim da negociação.
              </p>
              <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
                <Link
                  href="/comprar"
                  className="rounded-md bg-white px-8 py-3 text-lg font-semibold text-primary shadow-sm transition-transform duration-150 hover:-translate-y-0.5 hover:shadow-lg"
                >
                  Comprar carta
                </Link>
                <Link
                  href="/vender"
                  className="rounded-md border border-white/40 px-8 py-3 text-lg font-semibold text-white transition-transform duration-150 hover:-translate-y-0.5 hover:bg-white/10"
                >
                  Anunciar minha carta
                </Link>
              </div>

              {/* Barra de confiança — só dado real/verificável */}
              <div className="mx-auto mt-10 flex max-w-3xl flex-wrap items-center justify-center gap-x-6 gap-y-3 border-t border-white/15 pt-6 text-sm font-medium text-white/70">
                <span>🔒 Site seguro (SSL)</span>
                <span>🛡️ Conforme a LGPD</span>
                <span>🤝 Atendimento especializado</span>
                {temWhatsApp() && <span>💬 WhatsApp {WHATSAPP_NUMERO}</span>}
              </div>
            </section>
          </Reveal>
        </Container>
      </div>

      {/* Como funciona */}
      <div className="py-20">
        <Container>
          <Reveal>
            <section>
              <h2 className="text-2xl font-bold text-primary md:text-3xl">Como funciona</h2>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {COMO_FUNCIONA.map((etapa, i) => (
                  <div
                    key={etapa.titulo}
                    className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-gradient text-lg font-bold text-white">
                      {i + 1}
                    </span>
                    <h3 className="mt-3 font-semibold text-primary">{etapa.titulo}</h3>
                    <p className="mt-2 text-sm text-slate-600">{etapa.desc}</p>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>
        </Container>
      </div>

      {/* Tipos de consórcio */}
      <div className="bg-slate-50 py-20">
        <Container>
          <Reveal>
            <section>
              <h2 className="text-2xl font-bold text-primary md:text-3xl">Tipos de consórcio</h2>
              <p className="mt-2 max-w-2xl text-slate-600">
                Encontre cartas de acordo com o que você procura.
              </p>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {TIPOS_CONSORCIO.map((tipo) => (
                  <div
                    key={tipo.nome}
                    className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-primary hover:shadow-md"
                  >
                    <h3 className="text-lg font-semibold text-primary">{tipo.nome}</h3>
                    <p className="mt-2 text-sm text-slate-600">{tipo.desc}</p>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>
        </Container>
      </div>

      {/* Diferenciais */}
      <div className="py-20">
        <Container>
          <Reveal>
            <section>
              <h2 className="text-2xl font-bold text-primary md:text-3xl">
                Por que a Central das Cartas
              </h2>
              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                {DIFERENCIAIS.map((item) => (
                  <div
                    key={item.titulo}
                    className="rounded-2xl border border-slate-200 p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <h3 className="font-semibold text-primary">{item.titulo}</h3>
                    <p className="mt-2 text-slate-600">{item.texto}</p>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>
        </Container>
      </div>

      {/* FAQ */}
      <div className="bg-slate-50 py-20">
        <Container>
          <Reveal>
            <section>
              <h2 className="text-2xl font-bold text-primary md:text-3xl">
                Perguntas frequentes
              </h2>
              <div className="mt-8 space-y-4">
                {FAQ.map((item) => (
                  <div
                    key={item.pergunta}
                    className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                  >
                    <h3 className="font-semibold text-primary">{item.pergunta}</h3>
                    <p className="mt-2 text-slate-600">{item.resposta}</p>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>
        </Container>
      </div>

      {/* Chamada final */}
      <div className="bg-brand-gradient">
        <Container className="py-20">
          <Reveal>
            <section className="text-center">
              <h2 className="text-2xl font-bold text-white md:text-3xl">
                Pronto para negociar sua carta?
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-white/80">
                Compre ou anuncie uma carta de consórcio com curadoria e acompanhamento
                especializado.
              </p>
              <Link
                href="/comprar"
                className="mt-8 inline-block rounded-md bg-white px-8 py-3 text-lg font-semibold text-primary shadow-lg transition-transform duration-150 hover:-translate-y-0.5 hover:bg-slate-100"
              >
                Começar agora
              </Link>
            </section>
          </Reveal>
        </Container>
      </div>
    </>
  );
}
