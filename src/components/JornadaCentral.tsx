import Link from "next/link";
import Container from "@/components/Container";
import FaqAccordion from "@/components/FaqAccordion";
import LeadForm from "@/components/LeadForm";
import type { TipoInteresse } from "@/types/lead";
import { CTA_PRE_ATIVACAO, IDENTIFICACAO_CENTRAL, captacaoAtiva, type Jornada } from "@/lib/jornadas";

/** Página de jornada (comprar/vender) com os textos finais da Muse de 22/12/2026. */
export default function JornadaCentral({ jornada, tipoInteresse }: { jornada: Jornada; tipoInteresse: TipoInteresse }) {
  const ativa = captacaoAtiva();
  const aviso = (
    <p className="rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">{jornada.aviso}</p>
  );
  return (
    <div>
      <div className="bg-brand-gradient">
        <Container className="py-16 sm:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-3xl font-bold leading-tight text-white md:text-4xl">{jornada.h1}</h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-white/80">{jornada.subtitulo}</p>
            <div className="mt-8">
              {ativa ? (
                <a href="#formulario" className="inline-block rounded-lg bg-accent px-6 py-3 font-semibold text-primary">
                  {jornada.ctaPos}
                </a>
              ) : (
                <p className="inline-block rounded-lg bg-white/10 px-6 py-3 font-semibold text-white">{CTA_PRE_ATIVACAO}</p>
              )}
              <p className="mt-3 text-sm text-white/70">{jornada.microtexto}</p>
            </div>
          </div>
        </Container>
      </div>

      <Container className="space-y-12 py-12">
        {aviso}

        <section>
          <h2 className="text-2xl font-bold text-primary">Transparência</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-700">
            {jornada.transparencia.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary">Como funciona</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-700">
            {jornada.passos.map((p) => <li key={p}>{p}</li>)}
          </ol>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary">{jornada.educativoTitulo}</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-700">
            {jornada.educativo.map((e) => <li key={e}>{e}</li>)}
          </ul>
          {jornada.educativoFecho && <p className="mt-4 text-slate-700">{jornada.educativoFecho}</p>}
        </section>

        <section id="formulario" className="mx-auto max-w-2xl">
          <h2 className="text-2xl font-bold text-primary">{jornada.formTitulo}</h2>
          {ativa ? (
            <>
              <p className="mt-3 text-slate-700">{jornada.formIntro}</p>
              <div className="mt-6"><LeadForm tipoInteresse={tipoInteresse} /></div>
              <p className="mt-3 text-sm text-slate-500">{jornada.formMicrotexto}</p>
            </>
          ) : (
            <p className="mt-3 rounded-lg border border-slate-200 bg-slate-50 p-4 text-slate-700">
              A captação ainda não está ativada: este formulário não recebe envios nesta fase. {CTA_PRE_ATIVACAO}
            </p>
          )}
          <div className="mt-4">{aviso}</div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary">Perguntas frequentes</h2>
          <FaqAccordion itens={jornada.faq} />
        </section>

        <section className="border-t border-slate-200 pt-6 text-sm text-slate-600">
          <p>{jornada.aviso}</p>
          <p className="mt-2">
            <Link href="/privacidade" className="underline">Política de privacidade</Link>
            {" · "}
            <Link href={jornada.rodapeLink.href} className="underline">{jornada.rodapeLink.texto}</Link>
          </p>
          <p className="mt-2">Identificação oficial da Central: {IDENTIFICACAO_CENTRAL}</p>
        </section>
      </Container>
    </div>
  );
}
