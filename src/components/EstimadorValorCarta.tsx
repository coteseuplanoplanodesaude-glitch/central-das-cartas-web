"use client";

import { useState } from "react";

/**
 * Calculadora ilustrativa de ponto de partida — NÃO é uma avaliação, é só
 * aritmética simples sobre o que a pessoa informa (crédito - saldo devedor),
 * deixando claro que a proposta final depende de análise completa (mesmo
 * princípio de não fabricar dado/promessa financeira do resto do site).
 */
export default function EstimadorValorCarta() {
  const [valorCredito, setValorCredito] = useState("");
  const [saldoDevedor, setSaldoDevedor] = useState("");
  const [parcelasPagas, setParcelasPagas] = useState("");

  const credito = Number(valorCredito.replace(",", "."));
  const saldo = Number(saldoDevedor.replace(",", "."));
  const temNumeros = valorCredito !== "" && saldoDevedor !== "" && !Number.isNaN(credito) && !Number.isNaN(saldo);
  const estimativa = temNumeros ? Math.max(credito - saldo, 0) : null;

  const formatar = (valor: number) =>
    valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <h3 className="text-lg font-semibold text-primary">Estimativa rápida</h3>
      <p className="mt-1 text-sm text-slate-500">
        Um ponto de partida ilustrativo — não é uma proposta. A avaliação final
        do consultor considera também administradora, grupo, prazo restante e
        liquidez de mercado.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        <div>
          <label className="block text-xs font-medium text-slate-600">Valor do crédito (R$)</label>
          <input
            inputMode="decimal"
            value={valorCredito}
            onChange={(e) => setValorCredito(e.target.value)}
            className="mt-1 w-full rounded-md border border-slate-300 p-2 text-sm"
            placeholder="Ex.: 80000"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600">Saldo devedor (R$)</label>
          <input
            inputMode="decimal"
            value={saldoDevedor}
            onChange={(e) => setSaldoDevedor(e.target.value)}
            className="mt-1 w-full rounded-md border border-slate-300 p-2 text-sm"
            placeholder="Ex.: 30000"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600">Parcelas já pagas</label>
          <input
            inputMode="numeric"
            value={parcelasPagas}
            onChange={(e) => setParcelasPagas(e.target.value)}
            className="mt-1 w-full rounded-md border border-slate-300 p-2 text-sm"
            placeholder="Opcional"
          />
        </div>
      </div>

      <div className="mt-6 rounded-md bg-slate-50 p-4">
        {estimativa === null ? (
          <p className="text-sm text-slate-500">
            Preencha valor do crédito e saldo devedor para ver uma estimativa inicial.
          </p>
        ) : (
          <>
            <p className="text-sm text-slate-600">Estimativa inicial</p>
            <p className="text-2xl font-bold text-primary">{formatar(estimativa)}</p>
            <p className="mt-2 text-xs text-slate-500">
              Calculado como valor do crédito menos saldo devedor informados por
              você. Não considera taxas da administradora, ágio de mercado nem a
              liquidez específica do grupo — por isso a proposta real de um
              consultor pode ser maior, menor ou igual a esse número.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
