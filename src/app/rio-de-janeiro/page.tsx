import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import LeadForm from "@/components/LeadForm";
import { SITE_URL } from "@/lib/config";
import { getAllTiposConsorcio } from "@/lib/tiposConsorcio";
import { buildFaqJsonLd } from "@/lib/marketplaceInfo";

export const metadata: Metadata = {
  title: "Consórcio no Rio de Janeiro: comprar e vender carta contemplada",
  description:
    "Compre ou venda carta de consórcio contemplada no Rio de Janeiro com a Central das Cartas: imóvel, veículo, moto ou serviços, com consultoria especializada.",
  alternates: {
    canonical: `${SITE_URL}/rio-de-janeiro`,
  },
};

const FAQ_RJ = [
  {
    pergunta: "A Central das Cartas atende presencialmente no Rio de Janeiro?",
    resposta:
      "O atendimento é feito por um consultor especializado, com foco em quem está no Rio de Janeiro e região — todo o processo de curadoria, negociação e acompanhamento acontece de forma remota, por WhatsApp, e-mail ou telefone, o que agiliza o contato sem exigir deslocamento.",
  },
  {
    pergunta: "Faz diferença comprar uma carta contemplada de quem mora no Rio de Janeiro?",
    resposta:
      "A administradora responsável pelo consórcio é a mesma independentemente da cidade do vendedor ou comprador — o que muda é a curadoria e o suporte local que a Central das Cartas oferece a quem está na região, ajudando a entender a documentação e o processo de transferência de cota.",
  },
  {
    pergunta: "Quais tipos de carta de consórcio contemplada vocês têm para o Rio de Janeiro?",
    resposta:
      "Trabalhamos com cartas de imóvel, veículo, moto e serviços. A disponibilidade específica de cada carta na vitrine varia conforme a oferta do momento — fale com um consultor para saber o que está disponível hoje.",
  },
];

const faqJsonLd = buildFaqJsonLd(FAQ_RJ);

export default function RioDeJaneiroPage() {
  const tipos = getAllTiposConsorcio();

  return (
    <Container className="py-16 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Reveal>
        <h1 className="text-3xl font-bold text-primary md:text-4xl">
          Consórcio no Rio de Janeiro: comprar e vender carta contemplada
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-600">
          A Central das Cartas é uma consultoria especializada em consórcios que
          atende clientes no Rio de Janeiro e região — para quem quer comprar
          uma carta contemplada, vender uma cota, entrar em um grupo em
          andamento ou formar um consórcio novo direto com a administradora.
        </p>
        <p className="mt-4 max-w-2xl text-slate-600">
          Uma carta de consórcio contemplada já foi sorteada ou teve um lance
          vencedor, o que significa que o crédito está disponível para uso
          imediato pelo comprador. Antes de negociar, fazemos uma curadoria da
          oferta e um consultor acompanha o processo do primeiro contato até a
          formalização junto à administradora responsável.
        </p>
      </Reveal>

      <Reveal>
        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-primary md:text-3xl">
              O que você procura?
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <Link
                href="/comprar"
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-primary hover:shadow-md"
              >
                <h3 className="font-semibold text-primary">Comprar carta contemplada</h3>
                <p className="mt-2 text-sm text-slate-600">
                  Encontre uma carta com crédito já liberado, no Rio de Janeiro
                  ou de qualquer região do país.
                </p>
              </Link>
              <Link
                href="/vender"
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-primary hover:shadow-md"
              >
                <h3 className="font-semibold text-primary">Vender minha carta</h3>
                <p className="mt-2 text-sm text-slate-600">
                  Anuncie sua cota contemplada ou em andamento com curadoria e
                  acompanhamento de um consultor.
                </p>
              </Link>
              <Link
                href="/contato?interesse=formar-consorcio"
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-primary hover:shadow-md"
              >
                <h3 className="font-semibold text-primary">Formar consórcio novo</h3>
                <p className="mt-2 text-sm text-slate-600">
                  Simule ou contrate um consórcio novo direto com a
                  administradora, com apoio de um consultor.
                </p>
              </Link>
              <Link
                href="/contato?interesse=entrar-grupo"
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-primary hover:shadow-md"
              >
                <h3 className="font-semibold text-primary">Entrar em grupo em andamento</h3>
                <p className="mt-2 text-sm text-slate-600">
                  Uma alternativa a formar um grupo novo, com regras próprias
                  de cada administradora.
                </p>
              </Link>
            </div>

            <div className="mt-10 border-t border-slate-200 pt-8">
              <h2 className="text-xl font-bold text-primary">
                Tipos de consórcio disponíveis
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {tipos.map((tipo) => (
                  <Link
                    key={tipo.slug}
                    href={`/tipos/${tipo.slug}`}
                    className="rounded-xl border border-slate-200 p-4 text-sm font-medium text-primary transition hover:border-primary hover:bg-slate-50"
                  >
                    {tipo.nome}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="font-semibold text-primary">Peça uma consultoria</h2>
            <p className="mt-1 text-sm text-slate-500">
              Preencha os dados abaixo e um consultor entra em contato.
            </p>
            <div className="mt-6">
              <LeadForm tipoInteresse="CONSULTORIA" />
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal>
        <div className="mt-16 border-t border-slate-200 pt-10">
          <h2 className="text-2xl font-bold text-primary md:text-3xl">
            Perguntas frequentes sobre consórcio no Rio de Janeiro
          </h2>
          <div className="mt-8 space-y-4">
            {FAQ_RJ.map((item) => (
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
  );
}
