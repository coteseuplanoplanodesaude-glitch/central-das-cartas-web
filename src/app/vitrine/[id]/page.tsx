import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import LeadForm from "@/components/LeadForm";
import { prisma } from "@/lib/prisma";
import { SITE_URL } from "@/lib/config";
import { TIPO_CONSORCIO_LABEL } from "@/lib/tiposConsorcio";

interface Props {
  params: { id: string };
}

// select explícito: página pública nunca deve puxar vendedorNome/Email/Telefone.
async function getCartaPublica(id: string) {
  return prisma.carta.findFirst({
    where: { id, statusPublicacao: "PUBLICADA" },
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
      descricao: true,
    },
  });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const carta = await getCartaPublica(params.id);
  if (!carta) return { title: "Carta não encontrada" };

  const tipoLabel = TIPO_CONSORCIO_LABEL[carta.tipo] ?? carta.tipo;
  return {
    title: `Carta de ${tipoLabel} — ${carta.administradora}`,
    description: `Carta de consórcio de ${tipoLabel.toLowerCase()} da ${carta.administradora}, em ${carta.cidade}/${carta.estado}.`,
    alternates: {
      canonical: `${SITE_URL}/vitrine/${carta.id}`,
    },
  };
}

function formatarMoeda(valor: unknown): string {
  const numero = Number(valor);
  if (Number.isNaN(numero)) return "Consulte";
  return numero.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export default async function CartaDetalhePage({ params }: Props) {
  const carta = await getCartaPublica(params.id);
  if (!carta) notFound();

  const tipoLabel = TIPO_CONSORCIO_LABEL[carta.tipo] ?? carta.tipo;

  // Schema.org Product/Offer (auditoria SEO de 23/07/2026, item pendente).
  // Preço = valorCarta, o valor real que o comprador paga pela cota (não o
  // valorCredito, que é o crédito contratado). Availability sempre InStock
  // porque a query acima já filtra statusPublicacao: "PUBLICADA" - uma carta
  // vendida/removida da vitrine deixa de estar nesse status e a página
  // retorna 404 (notFound), então nenhuma carta "esgotada" chega a renderizar
  // este schema.
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `Carta de consórcio de ${tipoLabel} — ${carta.administradora}`,
    description:
      carta.descricao ??
      `Carta de consórcio de ${tipoLabel.toLowerCase()} da ${carta.administradora}, em ${carta.cidade}/${carta.estado}.`,
    brand: {
      "@type": "Organization",
      name: carta.administradora,
    },
    category: tipoLabel,
    offers: {
      "@type": "Offer",
      price: Number(carta.valorCarta),
      priceCurrency: "BRL",
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/vitrine/${carta.id}`,
      seller: {
        "@type": "Organization",
        name: "Central das Cartas",
      },
    },
  };

  return (
    <Container className="py-16 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <Reveal>
        <Link href="/vitrine" className="text-sm text-primary hover:underline">
          ← Voltar para a vitrine
        </Link>
      </Reveal>

      <div className="mt-4 grid gap-10 lg:grid-cols-5">
        <Reveal>
          <div className="lg:col-span-3">
            <span className="inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
              {tipoLabel}
            </span>
            <h1 className="mt-3 text-2xl font-bold text-primary md:text-3xl">
              Carta {carta.administradora} — {carta.cidade}/{carta.estado}
            </h1>
            <p className="mt-2 text-slate-500">
              {carta.status === "CONTEMPLADA" ? "Contemplada" : "Em andamento"}
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-xs text-slate-500">Valor do crédito</p>
                <p className="text-lg font-semibold text-primary">{formatarMoeda(carta.valorCredito)}</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-xs text-slate-500">Valor da carta</p>
                <p className="text-lg font-semibold text-primary">{formatarMoeda(carta.valorCarta)}</p>
              </div>
              {carta.parcelasRestantes !== null && (
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <p className="text-xs text-slate-500">Parcelas restantes</p>
                  <p className="text-lg font-semibold text-primary">{carta.parcelasRestantes}</p>
                </div>
              )}
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-xs text-slate-500">Administradora</p>
                <p className="text-lg font-semibold text-primary">{carta.administradora}</p>
              </div>
            </div>

            {carta.descricao && (
              <div className="mt-6">
                <h2 className="font-semibold text-primary">Sobre esta carta</h2>
                <p className="mt-2 text-slate-600">{carta.descricao}</p>
              </div>
            )}

            <p className="mt-8 text-sm text-slate-500">
              A formalização da cessão desta cota é feita junto à
              administradora responsável, com acompanhamento de um consultor
              da Central das Cartas do primeiro contato até a conclusão.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <div className="lg:col-span-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-primary">Tenho interesse nesta carta</h2>
              <p className="mt-1 text-sm text-slate-500">
                Um consultor entra em contato para confirmar os detalhes.
              </p>
              <div className="mt-4">
                <LeadForm tipoInteresse="COMPRAR" cartaId={carta.id} />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </Container>
  );
}
