import Link from "next/link";
import { prisma } from "@/lib/prisma";
import CartaStatusForm from "./CartaStatusForm";
import CartaVerificacaoForm from "./CartaVerificacaoForm";
import { cartaVerificada } from "@/lib/verificacaoCarta";
import { TIPO_CONSORCIO_LABEL } from "@/lib/tiposConsorcio";

export const metadata = {
  title: "Painel de Cartas (interno)",
  robots: { index: false, follow: false },
};

interface CartaRow {
  id: string;
  tipo: string;
  administradora: string;
  valorCredito: unknown;
  valorCarta: unknown;
  status: string;
  statusPublicacao: string;
  cidade: string;
  estado: string;
  vendedorNome: string;
  vendedorTelefone: string;
  verificadoPor: string | null;
  verificadoEm: Date | null;
  verificacaoEvidencia: string | null;
  verificacaoReferencia: string | null;
  criadoEm: Date;
}

const STATUS_PUB_FILTROS = ["TODOS", "RASCUNHO", "PUBLICADA", "EM_NEGOCIACAO", "VENDIDA", "REMOVIDA"] as const;

const STATUS_PUB_LABEL: Record<string, string> = {
  TODOS: "Todas",
  RASCUNHO: "Rascunho",
  PUBLICADA: "Publicada",
  EM_NEGOCIACAO: "Em negociação",
  VENDIDA: "Vendida",
  REMOVIDA: "Removida",
};

function formatarMoeda(valor: unknown): string {
  const numero = Number(valor);
  if (Number.isNaN(numero)) return "—";
  return numero.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export default async function AdminCartasPage({
  searchParams,
}: {
  searchParams: { status?: string };
}) {
  const statusFiltro = STATUS_PUB_FILTROS.includes(searchParams.status as never)
    ? (searchParams.status as (typeof STATUS_PUB_FILTROS)[number])
    : "TODOS";

  const todasCartas: CartaRow[] = await prisma.carta.findMany({
    orderBy: [{ criadoEm: "desc" }],
  });

  const cartas =
    statusFiltro === "TODOS"
      ? todasCartas
      : todasCartas.filter((c: CartaRow) => c.statusPublicacao === statusFiltro);

  const total = todasCartas.length;
  const publicadas = todasCartas.filter((c: CartaRow) => c.statusPublicacao === "PUBLICADA").length;
  const rascunhos = todasCartas.filter((c: CartaRow) => c.statusPublicacao === "RASCUNHO").length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-primary">Painel de Cartas</h1>
          <p className="text-sm text-slate-500">
            Uso interno — página sem link público, não indexada pelo Google.
          </p>
          <Link href="/admin/leads" className="mt-1 inline-block text-sm text-primary hover:underline">
            Ver painel de leads →
          </Link>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex gap-6 text-center">
            <div>
              <div className="text-2xl font-bold text-primary">{total}</div>
              <div className="text-xs text-slate-500">Total</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-green-600">{publicadas}</div>
              <div className="text-xs text-slate-500">Publicadas</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-slate-500">{rascunhos}</div>
              <div className="text-xs text-slate-500">Rascunho</div>
            </div>
          </div>
          <Link
            href="/admin/cartas/nova"
            className="rounded-md bg-brand-gradient px-4 py-2 text-sm font-semibold text-white hover:opacity-90"
          >
            + Nova carta
          </Link>
        </div>
      </div>

      <div className="mb-6 rounded-md border border-amber-300 bg-amber-50 p-4 text-sm text-amber-800">
        <strong>Atenção:</strong> só cartas com status <strong>Publicada</strong> aparecem
        na vitrine pública (<code>/vitrine</code>). Cartas cadastradas aqui nascem como
        <strong> Rascunho</strong> — confira os dados do vendedor antes de publicar.
        Publicar exige a <strong>verificação documental registrada</strong> (responsável,
        data, evidência e referência da confirmação junto à administradora); sem ela, a
        publicação é recusada com o motivo.
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {STATUS_PUB_FILTROS.map((s) => (
          <Link
            key={s}
            href={s === "TODOS" ? "/admin/cartas" : `/admin/cartas?status=${s}`}
            className={`rounded-full px-3 py-1 text-xs font-medium ${
              statusFiltro === s
                ? "bg-primary text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            {STATUS_PUB_LABEL[s]}
          </Link>
        ))}
      </div>

      {cartas.length === 0 ? (
        <p className="text-slate-500">
          {statusFiltro === "TODOS"
            ? 'Nenhuma carta cadastrada ainda. Use "+ Nova carta" para começar.'
            : `Nenhuma carta com status "${STATUS_PUB_LABEL[statusFiltro]}".`}
        </p>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-slate-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-100 text-slate-600">
              <tr>
                <th className="p-3">Data</th>
                <th className="p-3">Tipo</th>
                <th className="p-3">Administradora</th>
                <th className="p-3">Crédito</th>
                <th className="p-3">Valor da carta</th>
                <th className="p-3">Situação</th>
                <th className="p-3">Local</th>
                <th className="p-3">Vendedor</th>
                <th className="p-3">Verificação</th>
                <th className="p-3">Publicação</th>
              </tr>
            </thead>
            <tbody>
              {cartas.map((carta: CartaRow) => (
                <tr key={carta.id} className="border-t border-slate-100">
                  <td className="p-3 whitespace-nowrap text-slate-500">
                    {new Intl.DateTimeFormat("pt-BR", { dateStyle: "short", timeStyle: "short" }).format(
                      carta.criadoEm
                    )}
                  </td>
                  <td className="p-3">{TIPO_CONSORCIO_LABEL[carta.tipo] ?? carta.tipo}</td>
                  <td className="p-3">{carta.administradora}</td>
                  <td className="p-3">{formatarMoeda(carta.valorCredito)}</td>
                  <td className="p-3">{formatarMoeda(carta.valorCarta)}</td>
                  <td className="p-3">{carta.status === "CONTEMPLADA" ? "Contemplada" : "Em andamento"}</td>
                  <td className="p-3">{carta.cidade}/{carta.estado}</td>
                  <td className="p-3">
                    <div>{carta.vendedorNome}</div>
                    <div className="text-slate-500">{carta.vendedorTelefone}</div>
                  </td>
                  <td className="p-3">
                    {cartaVerificada(carta) ? (
                      <div className="text-xs">
                        <span className="font-medium text-green-700">
                          Verificada em{" "}
                          {new Intl.DateTimeFormat("pt-BR", { dateStyle: "short" }).format(
                            carta.verificadoEm as Date
                          )}{" "}
                          por {carta.verificadoPor}
                        </span>
                        <div className="text-slate-500">Ref.: {carta.verificacaoReferencia}</div>
                      </div>
                    ) : (
                      <span className="text-xs font-medium text-amber-700">Não verificada</span>
                    )}
                    {carta.statusPublicacao === "RASCUNHO" && (
                      <CartaVerificacaoForm
                        cartaId={carta.id}
                        verificadoPor={carta.verificadoPor}
                        verificacaoEvidencia={carta.verificacaoEvidencia}
                        verificacaoReferencia={carta.verificacaoReferencia}
                      />
                    )}
                  </td>
                  <td className="p-3">
                    <CartaStatusForm cartaId={carta.id} statusPublicacao={carta.statusPublicacao} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
