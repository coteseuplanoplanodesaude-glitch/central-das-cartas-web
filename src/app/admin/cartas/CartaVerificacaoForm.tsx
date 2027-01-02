"use client";

import { registrarVerificacaoCarta } from "./actions";

/**
 * Formulário do registro da verificação documental (carta em RASCUNHO):
 * responsável, referência/protocolo e evidência da confirmação junto à
 * administradora. A data é carimbada pelo servidor na Server Action.
 * Sem esse registro completo, a carta não publica (portão em actions.ts).
 */
export default function CartaVerificacaoForm({
  cartaId,
  verificadoPor,
  verificacaoEvidencia,
  verificacaoReferencia,
}: {
  cartaId: string;
  verificadoPor: string | null;
  verificacaoEvidencia: string | null;
  verificacaoReferencia: string | null;
}) {
  return (
    <details className="mt-2">
      <summary className="cursor-pointer text-xs font-medium text-primary hover:underline">
        {verificadoPor ? "Atualizar verificação" : "Registrar verificação"}
      </summary>
      <form action={registrarVerificacaoCarta} className="mt-2 space-y-2">
        <input type="hidden" name="id" value={cartaId} />
        <div>
          <label className="block text-xs text-slate-500" htmlFor={`verificadoPor-${cartaId}`}>
            Responsável pela verificação
          </label>
          <input
            id={`verificadoPor-${cartaId}`}
            name="verificadoPor"
            type="text"
            required
            defaultValue={verificadoPor ?? ""}
            className="w-full rounded border border-slate-300 p-1 text-xs"
          />
        </div>
        <div>
          <label className="block text-xs text-slate-500" htmlFor={`verificacaoReferencia-${cartaId}`}>
            Referência/protocolo da confirmação
          </label>
          <input
            id={`verificacaoReferencia-${cartaId}`}
            name="verificacaoReferencia"
            type="text"
            required
            defaultValue={verificacaoReferencia ?? ""}
            className="w-full rounded border border-slate-300 p-1 text-xs"
          />
        </div>
        <div>
          <label className="block text-xs text-slate-500" htmlFor={`verificacaoEvidencia-${cartaId}`}>
            Evidência (link, arquivo ou descrição da confirmação)
          </label>
          <input
            id={`verificacaoEvidencia-${cartaId}`}
            name="verificacaoEvidencia"
            type="text"
            required
            defaultValue={verificacaoEvidencia ?? ""}
            className="w-full rounded border border-slate-300 p-1 text-xs"
          />
        </div>
        <button
          type="submit"
          className="rounded bg-primary px-3 py-1 text-xs font-semibold text-white hover:opacity-90"
        >
          Salvar verificação
        </button>
      </form>
    </details>
  );
}
