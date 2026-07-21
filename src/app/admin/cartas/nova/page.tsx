import Link from "next/link";
import { criarCarta } from "../actions";
import { TIPO_CONSORCIO_LABEL } from "@/lib/tiposConsorcio";

export const metadata = {
  title: "Cadastrar carta (interno)",
  robots: { index: false, follow: false },
};

const TIPOS = ["IMOVEL", "VEICULO", "MOTO", "SERVICOS"] as const;

export default function NovaCartaPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <div className="mb-6">
        <Link href="/admin/cartas" className="text-sm text-primary hover:underline">
          ← Voltar para o painel de cartas
        </Link>
        <h1 className="mt-2 text-2xl font-bold text-primary">Cadastrar nova carta</h1>
        <p className="text-sm text-slate-500">
          Cadastro manual pelo consultor — a carta nasce como Rascunho e só
          aparece na vitrine pública depois de você mudar o status para
          Publicada no painel.
        </p>
      </div>

      <form action={criarCarta} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium">Tipo de consórcio</label>
            <select name="tipo" required className="mt-1 w-full rounded-md border border-slate-300 p-2">
              {TIPOS.map((tipo) => (
                <option key={tipo} value={tipo}>
                  {TIPO_CONSORCIO_LABEL[tipo]}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium">Situação</label>
            <select name="status" required className="mt-1 w-full rounded-md border border-slate-300 p-2">
              <option value="CONTEMPLADA">Contemplada</option>
              <option value="NAO_CONTEMPLADA">Em andamento (não contemplada)</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium">Administradora</label>
            <input name="administradora" required className="mt-1 w-full rounded-md border border-slate-300 p-2" />
          </div>
          <div>
            <label className="block text-sm font-medium">Parcelas restantes</label>
            <input
              name="parcelasRestantes"
              type="number"
              min="0"
              className="mt-1 w-full rounded-md border border-slate-300 p-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Valor do crédito (R$)</label>
            <input
              name="valorCredito"
              type="number"
              min="0"
              step="0.01"
              required
              className="mt-1 w-full rounded-md border border-slate-300 p-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Valor da carta (R$)</label>
            <input
              name="valorCarta"
              type="number"
              min="0"
              step="0.01"
              required
              className="mt-1 w-full rounded-md border border-slate-300 p-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Cidade</label>
            <input name="cidade" required className="mt-1 w-full rounded-md border border-slate-300 p-2" />
          </div>
          <div>
            <label className="block text-sm font-medium">Estado (UF)</label>
            <input name="estado" required maxLength={2} className="mt-1 w-full rounded-md border border-slate-300 p-2" />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium">Descrição (opcional)</label>
          <textarea name="descricao" rows={3} className="mt-1 w-full rounded-md border border-slate-300 p-2" />
        </div>

        <div className="border-t border-slate-200 pt-4">
          <p className="text-sm font-semibold text-primary">Dados do vendedor (uso interno, nunca exibido na vitrine)</p>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium">Nome</label>
              <input name="vendedorNome" required className="mt-1 w-full rounded-md border border-slate-300 p-2" />
            </div>
            <div>
              <label className="block text-sm font-medium">Telefone</label>
              <input name="vendedorTelefone" required className="mt-1 w-full rounded-md border border-slate-300 p-2" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium">E-mail</label>
              <input
                name="vendedorEmail"
                type="email"
                required
                className="mt-1 w-full rounded-md border border-slate-300 p-2"
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="w-full rounded-md bg-brand-gradient px-6 py-3 font-semibold text-white hover:opacity-90"
        >
          Cadastrar carta (como Rascunho)
        </button>
      </form>
    </div>
  );
}
