import type { Metadata } from "next";
import { compartilhamento } from "@/lib/compartilhamento";
import Link from "next/link";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import { prisma } from "@/lib/prisma";
import { SITE_URL } from "@/lib/config";
import { TIPO_CONSORCIO_LABEL, slugParaTipoConsorcio, getAllTiposConsorcio } from "@/lib/tiposConsorcio";

export const metadata: Metadata = {
  ...compartilhamento("og-comprar", "Vitrine de cartas contempladas verificadas", "/vitrine"),
  title: "Vitrine de cartas de consórcio",
  description:
    "Cartas de consórcio contempladas e em andamento, com curadoria da Central das Cartas — filtre por tipo e fale com um consultor.",
  alternates: {
    canonical: `${SITE_URL}/vitrine`,
  },
};

interface CartaVitrine {
  id: string;
  tipo: string;
  administradora: string;
  valorCredito: unknown;
  valorCarta: unknown;
  parcelasRestantes: number | null;
  status: string;
  cidade: string;
  estado: string;
}

function formatarMoeda(valor: unknown): string {
  const numero = Number(valor);
  if (Number.isNaN(numero)) return "Consulte";
  return numero.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export default async function VitrinePage({
  searchParams,
}: {
  searchParams: { tipo?: string };
}) {
  const tipos = getAllTiposConsorcio();
  const tipoSlug = searchParams.tipo;
  const tipoEnum = tipoSlug ? slugParaTipoConsorcio(tipoSlug) : undefined;

  // Só cartas PUBLICADA aparecem aqui — RASCUNHO/EM_NEGOCIACAO/VENDIDA/REMOVIDA
  // ficam restritas ao painel /admin/cartas. select explícito: nunca puxamos
  // vendedorNome/vendedorEmail/vendedorTelefone para uma página pública.
  const cartas: CartaVitrine[] = await prisma.carta.findMany({
    where: {
      statusPublicacao: "PUBLICADA",
      ...(tipoEnum ? { tipo: tipoEnum as never } : {}),
    },
    select: {
      id: true,
      tipo: true,
      administradora: true,
      valorCredito: true,
      valorCarta: true,
      parcelasRestantes: true,
      status: true,
      cidade: true,
      estado: true,
    },
    orderBy: [{ criadoEm: "desc" }],
  });

  return (
    <Container className="py-16 sm:py-20">
      <Reveal>
        <h1 className="text-3xl font-bold text-primary md:text-4xl">Vitrine de cartas</h1>
        <p className="mt-3 max-w-2xl text-slate-600">
          Cartas de consórcio contempladas e em andamento, com curadoria da
          Central das Cartas. Não encontrou o que procura?{" "}
          <Link href="/comprar" className="font-semibold text-primary underline underline-offset-2">
            Fale com um consultor
          </Link>{" "}
          e conte o que você precisa.
        </p>
      </Reveal>

      <Reveal>
        <div className="mt-8 flex flex-wrap gap-2">
          <Link
            href="/vitrine"
            className={`rounded-full px-4 py-1.5 text-sm font-medium ${
              !tipoSlug ? "bg-primary text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            Todas
          </Link>
          {tipos.map((t) => (
            <Link
              key={t.slug}
              href={`/vitrine?tipo=${t.slug}`}
              className={`rounded-full px-4 py-1.5 text-sm font-medium ${
                tipoSlug === t.slug ? "bg-primary text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {t.nome}
            </Link>
          ))}
        </div>
      </Reveal>

      <Reveal>
        {cartas.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center">
            <p className="text-lg font-semibold text-primary">
              Ainda não há cartas publicadas nesta categoria.
            </p>
            <p className="mx-auto mt-2 max-w-md text-slate-600">
              Estamos no início da operação — novas cartas entram na vitrine
              conforme passam pela curadoria da nossa equipe. Quer vender a sua?{" "}
              <Link href="/vender" className="font-semibold text-primary underline underline-offset-2">
                Anuncie aqui
              </Link>
              , ou{" "}
              <Link href="/comprar" className="font-semibold text-primary underline underline-offset-2">
                fale com um consultor
              </Link>{" "}
              para ser avisado quando surgir uma oportunidade.
            </p>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {cartas.map((carta) => (
              <Link
                key={carta.id}
                href={`/vitrine/${carta.id}`}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-primary hover:shadow-md"
              >
                <span className="inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                  {TIPO_CONSORCIO_LABEL[carta.tipo] ?? carta.tipo}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-primary">
                  {carta.administradora}
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  {carta.cidade}/{carta.estado} ·{" "}
                  {carta.status === "CONTEMPLADA" ? "Contemplada" : "Em andamento"}
                </p>
                <div className="mt-4 space-y-1 text-sm">
                  <p className="text-slate-600">
                    Crédito: <span className="font-semibold text-primary">{formatarMoeda(carta.valorCredito)}</span>
                  </p>
                  <p className="text-slate-600">
                    Valor da carta: <span className="font-semibold text-primary">{formatarMoeda(carta.valorCarta)}</span>
                  </p>
                  {carta.parcelasRestantes !== null && (
                    <p className="text-slate-600">Parcelas restantes: {carta.parcelasRestantes}</p>
                  )}
                </div>
                <span className="mt-4 inline-block text-sm font-semibold text-primary">
                  Ver detalhes →
                </span>
              </Link>
            ))}
          </div>
        )}
      </Reveal>
    </Container>
  );
}
