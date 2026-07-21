"use client";

import { atualizarStatus } from "./actions";

const STATUS_OPCOES = ["NOVO", "CONTATADO", "EM_NEGOCIACAO", "FECHADO", "PERDIDO"] as const;

const STATUS_LABEL: Record<string, string> = {
  NOVO: "Novo",
  CONTATADO: "Contatado",
  EM_NEGOCIACAO: "Em negociação",
  FECHADO: "Fechado",
  PERDIDO: "Perdido",
};

const STATUS_COR: Record<string, string> = {
  NOVO: "bg-blue-100 text-blue-800",
  CONTATADO: "bg-yellow-100 text-yellow-800",
  EM_NEGOCIACAO: "bg-purple-100 text-purple-800",
  FECHADO: "bg-green-100 text-green-800",
  PERDIDO: "bg-slate-200 text-slate-600",
};

export default function LeadStatusForm({ leadId, status }: { leadId: string; status: string }) {
  return (
    <form action={atualizarStatus} className="flex items-center gap-2">
      <input type="hidden" name="id" value={leadId} />
      <span className={`rounded-full px-2 py-1 text-xs font-medium ${STATUS_COR[status]}`}>
        {STATUS_LABEL[status]}
      </span>
      <select
        name="status"
        defaultValue={status}
        onChange={(e) => e.currentTarget.form?.requestSubmit()}
        className="rounded border border-slate-300 p-1 text-xs"
      >
        {STATUS_OPCOES.map((s) => (
          <option key={s} value={s}>
            {STATUS_LABEL[s]}
          </option>
        ))}
      </select>
    </form>
  );
}
