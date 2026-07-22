import Image from "next/image";
import Link from "next/link";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import IconeBadge from "@/components/IconeBadge";
import { temWhatsApp, WHATSAPP_NUMERO } from "@/lib/config";
import { IMAGEM_HERO_FAMILIA, IMAGENS_TIPO_CONSORCIO } from "@/lib/images";
import {
  COMO_FUNCIONA,
  COMPROMISSOS,
  DIFERENCIAIS,
  FAQ,
  PRODUTOS_SERVICOS,
  buildFaqJsonLd,
} from "@/lib/marketplaceInfo";
import { getAllTiposConsorcio } from "@/lib/tiposConsorcio";

const TIPOS_CONSORCIO = getAllTiposConsorcio();
const faqJsonLd = buildFaqJsonLd(FAQ);

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      {/* Hero */}
      <div className="relative overflow-hidden bg-brand-gradient">
        <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

        <Container className="relative py-20 sm:py-28">
          <Reveal>
            <section className="grid items-center gap-12 lg:grid-cols-2">
              <div className="text-center lg:text-left">
                <p className="text-sm font-semibold uppercase tracking-wide text-accent-light">
                  centraldascartas.com
                </p>
                <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl">
                  Consultoria completa em consórcios, do planejamento à contemplação
                </h1>
                <p className="mx-auto mt-5 max-w-2xl text-lg text-white/80 lg:mx-0">
                  Em um só lugar: compra e venda de cartas contempladas, cartas em
                  andamento, formação de consórcio novo e entrada em grupos já
                  existentes — com consultoria especializada e acompanhamento do
                  início à formalização.
                </p>
                <p className="mx-auto mt-3 max-w-2xl text-lg text-white/80 lg:mx-0">
                  Antes de qualquer decisão, fazemos uma análise completa para quem
                  quer adquirir uma carta nova ou uma carta em andamento — sempre
                  considerando administradora, grupo, prazo e condições.
                </p>
                <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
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

                {/* CTA de consórcio novo — pedido do cliente (22/07/2026):
                    destaque tipo Bradesco Consórcios, com "simular" (baixo
                    compromisso) e "contratar" (alto compromisso) lado a lado.
                    Como não temos tabela real de simulação da administradora,
                    os dois levam ao formulário de consultoria (FORMAR_CONSORCIO)
                    — é um consultor real quem faz a simulação, nunca um número
                    calculado sem dado real por trás. */}
                <div className="mx-auto mt-6 max-w-xl rounded-2xl border border-white/20 bg-white/10 p-5 text-center backdrop-blur-sm lg:mx-0 lg:text-left">
                  <p className="text-sm font-semibold text-white">
                    Quer um consórcio novo, direto com a administradora?
                  </p>
                  <div className="mt-4 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
                    <Link
                      href="/contato?interesse=formar-consorcio"
                      className="rounded-md border-2 border-white px-6 py-2.5 text-base font-semibold text-white transition-transform duration-150 hover:-translate-y-0.5 hover:bg-white/10"
                    >
                      Simular consórcio novo
                    </Link>
                    <Link
                      href="/contato?interesse=formar-consorcio"
                      className="rounded-md bg-accent px-6 py-2.5 text-base font-semibold text-white shadow-sm transition-transform duration-150 hover:-translate-y-0.5 hover:shadow-lg"
                    >
                      Contratar consórcio novo
                    </Link>
                  </div>
                </div>

                <p className="mt-6 text-sm text-white/70">
                  Quer entrar em um grupo em andamento ou não sabe por onde
                  começar?{" "}
                  <Link href="/servicos" className="font-semibold text-white underline underline-offset-2">
                    Veja todos os nossos serviços
                  </Link>
                  .
                </p>

                {/* Barra de confiança — só dado real/verificável */}
                <div className="mx-auto mt-10 flex max-w-3xl flex-wrap items-center justify-center gap-x-6 gap-y-3 border-t border-white/15 pt-6 text-sm font-medium text-white/70 lg:mx-0 lg:justify-start">
                  <span>🔒 Site seguro (SSL)</span>
                  <span>🛡️ Conforme a LGPD</span>
                  <span>🤝 Atendimento especializado</span>
                  {temWhatsApp() && <span>💬 WhatsApp {WHATSAPP_NUMERO}</span>}
                </div>
              </div>

              <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-3xl shadow-2xl ring-1 ring-white/20 lg:max-w-none">
                <Image
                  src={IMAGEM_HERO_FAMILIA.url}
                  alt={IMAGEM_HERO_FAMILIA.alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 40vw, 90vw"
                  className="object-cover"
                />
              </div>
            </section>
          </Reveal>
        </Container>
      </div>

      {/* Sobre */}
      <div className="bg-slate-50 py-20">
        <Container>
          <Reveal>
            <section>
              <h2 className="text-2xl font-bold text-primary md:text-3xl">
                Sobre a Central das Cartas
              </h2>
              <p className="mt-4 max-w-3xl text-slate-600">
                A Central das Cartas é uma consultoria especializada em soluções
                de consórcio. Em vez de oferecer uma solução padronizada,
                analisamos o objetivo, o perfil financeiro e o prazo de cada
                cliente para indicar o caminho mais adequado — comprar uma carta
                contemplada, vender uma cota, entrar em um grupo já em andamento
                ou planejar a formação de um consórcio novo.
              </p>
              <p className="mt-3 max-w-3xl text-slate-600">
                Atendemos pessoas físicas e jurídicas, com curadoria da oferta,
                segurança documental e acompanhamento consultivo do primeiro
                contato até a formalização junto à administradora responsável.
              </p>
              <p className="mt-3 max-w-3xl text-slate-600">
                A Central das Cartas faz parte do grupo Melhor Seguros.
              </p>
            </section>
          </Reveal>
        </Container>
      </div>

      {/* Nossos produtos e serviços */}
      <div className="py-20">
        <Container>
          <Reveal>
            <section>
              <h2 className="text-2xl font-bold text-primary md:text-3xl">
                Nossos produtos e serviços
              </h2>
              <p className="mt-2 max-w-2xl text-slate-600">
                Não trabalhamos com solução padronizada. Cada cliente recebe uma
                consultoria para identificar a alternativa mais adequada às suas
                necessidades.
              </p>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {PRODUTOS_SERVICOS.map((produto) => (
                  <Link
                    key={produto.slug}
                    href={`/servicos#${produto.slug}`}
                    className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-primary hover:shadow-md"
                  >
                    <h3 className="font-semibold text-primary">{produto.titulo}</h3>
                    <p className="mt-2 text-sm text-slate-600">{produto.resumo}</p>
                  </Link>
                ))}
              </div>
              <div className="mt-8 text-center">
                <Link
                  href="/servicos"
                  className="inline-block rounded-md border border-primary px-6 py-2.5 text-sm font-semibold text-primary transition hover:bg-primary hover:text-white"
                >
                  Ver todos os serviços em detalhe
                </Link>
              </div>
            </section>
          </Reveal>
        </Container>
      </div>

      {/* Como funciona */}
      <div className="bg-slate-50 py-20">
        <Container>
          <Reveal>
            <section>
              <h2 className="text-2xl font-bold text-primary md:text-3xl">
                Como funciona a compra e venda de cartas
              </h2>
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
      <div className="py-20">
        <Container>
          <Reveal>
            <section>
              <h2 className="text-2xl font-bold text-primary md:text-3xl">Tipos de consórcio</h2>
              <p className="mt-2 max-w-2xl text-slate-600">
                Encontre cartas de acordo com o que você procura.
              </p>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {TIPOS_CONSORCIO.map((tipo) => {
                  const imagem = IMAGENS_TIPO_CONSORCIO[tipo.slug];
                  return (
                    <Link
                      key={tipo.slug}
                      href={`/tipos/${tipo.slug}`}
                      className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:border-primary hover:shadow-md"
                    >
                      {imagem && (
                        <div className="relative h-36 w-full overflow-hidden">
                          <Image
                            src={imagem.url}
                            alt={imagem.alt}
                            fill
                            sizes="(min-width: 1024px) 25vw, 50vw"
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                      )}
                      <div className="p-6">
                        <h3 className="text-lg font-semibold text-primary">{tipo.nome}</h3>
                        <p className="mt-2 text-sm text-slate-600">{tipo.resumo}</p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          </Reveal>
        </Container>
      </div>

      {/* Nossos compromissos */}
      <div className="bg-slate-50 py-20">
        <Container>
          <Reveal>
            <section>
              <h2 className="text-2xl font-bold text-primary md:text-3xl">
                Nossos compromissos
              </h2>
              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                {COMPROMISSOS.map((item) => (
                  <div
                    key={item.titulo}
                    className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <IconeBadge icone={item.icone} tamanho="h-11 w-11" textoTamanho="text-xl" />
                    <h3 className="mt-3 font-semibold text-primary">{item.titulo}</h3>
                    <p className="mt-2 text-slate-600">{item.texto}</p>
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
                    <IconeBadge icone={item.icone} />
                    <h3 className="mt-3 font-semibold text-primary">{item.titulo}</h3>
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
                Pronto para encontrar a melhor estratégia para você?
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-white/80">
                Comprar, vender, entrar em um grupo em andamento ou formar um
                consórcio novo — fale com um consultor e receba uma análise
                personalizada.
              </p>
              <Link
                href="/servicos"
                className="mt-8 inline-block rounded-md bg-white px-8 py-3 text-lg font-semibold text-primary shadow-lg transition-transform duration-150 hover:-translate-y-0.5 hover:bg-slate-100"
              >
                Ver todos os serviços
              </Link>
            </section>
          </Reveal>
        </Container>
      </div>
    </>
  );
}
