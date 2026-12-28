import type { Metadata } from "next";
import { compartilhamento } from "@/lib/compartilhamento";
import Link from "next/link";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import IconeBadge from "@/components/IconeBadge";
import LeadForm from "@/components/LeadForm";
import EstimadorValorCarta from "@/components/EstimadorValorCarta";
import { COMO_FUNCIONA_VENDA, DIFERENCIAIS_VENDA, COMPROMISSOS, FAQ } from "@/lib/marketplaceInfo";
import { SITE_URL } from "@/lib/config";

export const metadata: Metadata = {
  ...compartilhamento("og-vender", "Venda sua carta contemplada com segurança", "/vender"),
  title: "Vender minha carta de consórcio com segurança",
  description:
    "Avaliação gratuita da sua carta de consórcio contemplada ou em andamento, com análise completa, proposta transparente e acompanhamento até o pagamento.",
  alternates: {
    canonical: `${SITE_URL}/vender`,
  },
};

export default function VenderPage() {
  return (
    <div className="relative overflow-hidden">
      {/* Hero */}
      <div className="relative overflow-hidden bg-brand-gradient">
        <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
        <Container className="relative py-16 sm:py-24">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-3xl font-bold leading-tight text-white md:text-4xl">
                Quer vender sua carta de consórcio com segurança e pelo melhor valor?
              </h1>
              <p className="mx-auto mt-5 max-w-2xl text-lg text-white/80">
                Somos especialistas na análise e intermediação de cartas de
                consórcio contempladas e em andamento. Avaliamos cada caso
                individualmente para buscar a melhor negociação possível.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
                <Link
                  href="#avaliar"
                  className="rounded-md bg-white px-8 py-3 text-lg font-semibold text-primary shadow-sm transition-transform duration-150 hover:-translate-y-0.5 hover:shadow-lg"
                >
                  Solicitar Avaliação Gratuita
                </Link>
                <Link
                  href="#avaliar"
                  className="rounded-md border border-white/40 px-8 py-3 text-lg font-semibold text-white transition-transform duration-150 hover:-translate-y-0.5 hover:bg-white/10"
                >
                  Receber Proposta
                </Link>
              </div>
            </div>
          </Reveal>
        </Container>
      </div>

      {/* Como funciona */}
      <div className="bg-slate-50 py-16 sm:py-20">
        <Container>
          <Reveal>
            <h2 className="text-center text-2xl font-bold text-primary md:text-3xl">Como funciona</h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {COMO_FUNCIONA_VENDA.map((etapa, i) => (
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
          </Reveal>
        </Container>
      </div>

      {/* Formulário / Simulação */}
      <div id="avaliar" className="scroll-mt-20 py-16 sm:py-20">
        <Container>
          <Reveal>
            <div className="mx-auto max-w-2xl">
              <h2 className="text-center text-2xl font-bold text-primary md:text-3xl">
                Solicite sua avaliação gratuita
              </h2>
              <p className="mt-3 text-center text-slate-600">
                Conte um pouco sobre sua carta. Um consultor entrará em contato — meta
                da Fase 1: em até 15 minutos, em horário comercial.
              </p>
              <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <LeadForm tipoInteresse="VENDER" />
              </div>
            </div>
          </Reveal>
        </Container>
      </div>

      {/* Calculadora */}
      <div className="bg-slate-50 py-16 sm:py-20">
        <Container>
          <Reveal>
            <div className="mx-auto max-w-2xl">
              <h2 className="text-center text-2xl font-bold text-primary md:text-3xl">
                Quanto vale minha carta?
              </h2>
              <p className="mt-3 text-center text-slate-600">
                Use a calculadora para ter uma primeira ideia — a proposta final
                vem da análise completa de um consultor.
              </p>
              <div className="mt-8">
                <EstimadorValorCarta />
              </div>
            </div>
          </Reveal>
        </Container>
      </div>

      {/* Diferenciais */}
      <div className="py-16 sm:py-20">
        <Container>
          <Reveal>
            <h2 className="text-center text-2xl font-bold text-primary md:text-3xl">
              Por que vender sua carta com a Central das Cartas
            </h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {DIFERENCIAIS_VENDA.map((item) => (
                <div
                  key={item.titulo}
                  className="rounded-2xl border border-slate-200 p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <IconeBadge icone={item.icone} />
                  <h3 className="mt-3 font-semibold text-primary">{item.titulo}</h3>
                  <p className="mt-2 text-sm text-slate-600">{item.texto}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </Container>
      </div>

      {/* Credibilidade — compromissos reais (sem depoimento fabricado) + FAQ */}
      <div className="bg-slate-50 py-16 sm:py-20">
        <Container>
          <Reveal>
            <h2 className="text-center text-2xl font-bold text-primary md:text-3xl">
              Nossos compromissos com quem vende
            </h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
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
          </Reveal>

          <Reveal>
            <div className="mt-16 border-t border-slate-200 pt-10">
              <h2 className="text-center text-2xl font-bold text-primary md:text-3xl">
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
            </div>
          </Reveal>
        </Container>
      </div>

      {/* Chamada final */}
      <div className="bg-brand-gradient">
        <Container className="py-16 sm:py-20">
          <Reveal>
            <div className="text-center">
              <h2 className="text-2xl font-bold text-white md:text-3xl">
                Sua carta pode valer mais do que você imagina.
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-white/80">
                Solicite uma avaliação gratuita e descubra as melhores
                oportunidades para vender sua carta com rapidez, segurança e
                total transparência.
              </p>
              <Link
                href="#avaliar"
                className="mt-8 inline-block rounded-md bg-white px-8 py-3 text-lg font-semibold text-primary shadow-lg transition-transform duration-150 hover:-translate-y-0.5 hover:bg-slate-100"
              >
                Quero Avaliar Minha Carta Agora
              </Link>
            </div>
          </Reveal>
        </Container>
      </div>
    </div>
  );
}
