"use client";

import { atualizarStatusPublicacao } from "./actions";

const STATUS_OPCOES = ["RASCUNHO", "PUBLICADA", "EM_NEGOCIACAO", "VENDIDA", "REMOVIDA"] as const;

const STATUS_LABEL: Record<string, string> = {
  RASCUNHO: "Rascunho",
  PUBLICADA: "Publicada",
  EM_NEGOCIACAO: "Em negociação",
  VENDIDA: "Vendida",
  REMOVIDA: "Removida",
};

const STATUS_COR: Record<string, string> = {
  RASCUNHO: "bg-slate-200 text-slate-600",
  PUBLICADA: "bg-green-100 text-green-800",
  EM_NEGOCIACAO: "bg-purple-100 text-purple-800",
  VENDIDA: "bg-blue-100 text-blue-800",
  REMOVIDA: "bg-red-100 text-red-800",
};

export default function CartaStatusForm({
  cartaId,
  statusPublicacao,
}: {
  cartaId: string;
  statusPublicacao: string;
}) {
  return (
    <form action={atualizarStatusPublicacao} className="flex items-center gap-2">
      <input type="hidden" name="id" value={cartaId} />
      <span className={`rounded-full px-2 py-1 text-xs font-medium ${STATUS_COR[statusPublicacao]}`}>
        {STATUS_LABEL[statusPublicacao]}
      </span>
      <select
        name="statusPublicacao"
        defaultValue={statusPublicacao}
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
