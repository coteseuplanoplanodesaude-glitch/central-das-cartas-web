import Link from "next/link";
import { prisma } from "@/lib/prisma";
import LeadStatusForm from "./LeadStatusForm";
import { faixaDoScore } from "@/lib/leadScoring";
import { LABEL_TIPO_INTERESSE, type TipoInteresse } from "@/types/lead";

export const metadata = {
  title: "Painel de Leads (interno)",
  robots: { index: false, follow: false },
};

interface LeadRow {
  id: string;
  nome: string;
  email: string;
  telefone: string;
  tipoInteresse: string;
  tipoConsorcio: string | null;
  origem: string | null;
  status: string;
  score: number;
  criadoEm: Date;
}

const FAIXA_SCORE_COR: Record<string, string> = {
  alta: "bg-green-100 text-green-800",
  media: "bg-amber-100 text-amber-800",
  baixa: "bg-slate-100 text-slate-600",
};

const STATUS_FILTROS = ["TODOS", "NOVO", "CONTATADO", "EM_NEGOCIACAO", "FECHADO", "PERDIDO"] as const;

const STATUS_LABEL: Record<string, string> = {
  TODOS: "Todos",
  NOVO: "Novo",
  CONTATADO: "Contatado",
  EM_NEGOCIACAO: "Em negociação",
  FECHADO: "Fechado",
  PERDIDO: "Perdido",
};

export default async function AdminLeadsPage({
  searchParams,
}: {
  searchParams: { status?: string };
}) {
  const statusFiltro = STATUS_FILTROS.includes(searchParams.status as never)
    ? (searchParams.status as (typeof STATUS_FILTROS)[number])
    : "TODOS";

  // Ordena por score (prioridade de atendimento) primeiro, depois por mais
  // recente — o consultor vê o lead mais valioso no topo, não só o mais novo.
  const todosLeads: LeadRow[] = await prisma.lead.findMany({
    orderBy: [{ score: "desc" }, { criadoEm: "desc" }],
    include: { consultor: true },
  });

  const leads =
    statusFiltro === "TODOS"
      ? todosLeads
      : todosLeads.filter((l: LeadRow) => l.status === statusFiltro);

  // Fila Central → MCC: entregas que esgotaram as tentativas. Esses leads
  // existem na Central, mas NÃO chegaram ao CRM do MCC — sem esta seção
  // (e sem o e-mail de alerta), a perda seria silenciosa.
  const falhasMcc = await prisma.mccEntrega.findMany({
    where: { status: "FALHA_DEFINITIVA" },
    include: { lead: true },
    orderBy: { atualizadoEm: "desc" },
    take: 20,
  });

  const total = todosLeads.length;
  const novos = todosLeads.filter((l: LeadRow) => l.status === "NOVO").length;
  const fechados = todosLeads.filter((l: LeadRow) => l.status === "FECHADO").length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-primary">Painel de Leads</h1>
          <p className="text-sm text-slate-500">
            Uso interno — página sem link público, não indexada pelo Google.
          </p>
          <Link href="/admin/cartas" className="mt-1 inline-block text-sm text-primary hover:underline">
            Ver painel de cartas →
          </Link>
        </div>
        <div className="flex gap-6 text-center">
          <div>
            <div className="text-2xl font-bold text-primary">{total}</div>
            <div className="text-xs text-slate-500">Total</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-blue-600">{novos}</div>
            <div className="text-xs text-slate-500">Novos</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-green-600">{fechados}</div>
            <div className="text-xs text-slate-500">Fechados</div>
          </div>
        </div>
      </div>

      <div className="mb-6 rounded-md border border-amber-300 bg-amber-50 p-4 text-sm text-amber-800">
        <strong>Atenção:</strong> o acesso a esta página exige login (usuário/senha
        definidos em <code>ADMIN_USER</code> / <code>ADMIN_PASSWORD</code> no <code>.env</code>).
        Enquanto essas variáveis não forem preenchidas, o painel fica bloqueado por
        padrão — são dados de clientes (LGPD), não podem ficar abertos ao público.
      </div>

      {falhasMcc.length > 0 && (
        <div className="mb-6 rounded-md border border-red-300 bg-red-50 p-4 text-sm text-red-800">
          <strong>⛔ Entregas ao MCC com falha definitiva ({falhasMcc.length}):</strong>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {falhasMcc.map((f) => (
              <li key={f.id}>
                {f.lead ? (
                  <>
                    {f.lead.nome} · {f.lead.telefone} · {f.lead.email}
                  </>
                ) : (
                  <>Lead {f.leadId} (removido)</>
                )}{" "}
                — {f.tentativas} tentativas · último erro: {f.ultimoErro ?? "não registrado"} ·{" "}
                {new Intl.DateTimeFormat("pt-BR", {
                  dateStyle: "short",
                  timeStyle: "short",
                }).format(f.atualizadoEm)}
              </li>
            ))}
          </ul>
          <p className="mt-2">
            Estes contatos não entraram no CRM do MCC. Se precisar, cadastre-os manualmente por lá.
          </p>
        </div>
      )}

      <div className="mb-4 flex flex-wrap gap-2">
        {STATUS_FILTROS.map((s) => (
          <Link
            key={s}
            href={s === "TODOS" ? "/admin/leads" : `/admin/leads?status=${s}`}
            className={`rounded-full px-3 py-1 text-xs font-medium ${
              statusFiltro === s
                ? "bg-primary text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            {STATUS_LABEL[s]}
          </Link>
        ))}
      </div>

      {leads.length === 0 ? (
        <p className="text-slate-500">
          {statusFiltro === "TODOS"
            ? "Nenhum lead cadastrado ainda. Teste os formulários em /comprar ou /vender."
            : `Nenhum lead com status "${STATUS_LABEL[statusFiltro]}".`}
        </p>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-slate-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-100 text-slate-600">
              <tr>
                <th className="p-3">Data</th>
                <th className="p-3">Nome</th>
                <th className="p-3">Contato</th>
                <th className="p-3">Interesse</th>
                <th className="p-3">Tipo</th>
                <th className="p-3">Origem</th>
                <th className="p-3">Prioridade</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead: LeadRow) => (
                <tr key={lead.id} className="border-t border-slate-100">
                  <td className="p-3 whitespace-nowrap text-slate-500">
                    {new Intl.DateTimeFormat("pt-BR", { dateStyle: "short", timeStyle: "short" }).format(
                      lead.criadoEm
                    )}
                  </td>
                  <td className="p-3 font-medium">{lead.nome}</td>
                  <td className="p-3">
                    <div>{lead.telefone}</div>
                    <div className="text-slate-500">{lead.email}</div>
                  </td>
                  <td className="p-3">
                    {LABEL_TIPO_INTERESSE[lead.tipoInteresse as TipoInteresse] ?? lead.tipoInteresse}
                  </td>
                  <td className="p-3">{lead.tipoConsorcio ?? "—"}</td>
                  <td className="p-3">{lead.origem ?? "—"}</td>
                  <td className="p-3">
                    <span
                      className={`rounded-full px-2 py-1 text-xs font-medium ${
                        FAIXA_SCORE_COR[faixaDoScore(lead.score)]
                      }`}
                    >
                      {lead.score} · {faixaDoScore(lead.score)}
                    </span>
                  </td>
                  <td className="p-3">
                    <LeadStatusForm leadId={lead.id} status={lead.status} />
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
