import { test } from "node:test";
import assert from "node:assert/strict";
import {
  LIMITE_MESES_LGPD,
  dataLimiteLimpeza,
  executarLimpezaLgpd,
  modoSimulacaoLimpeza,
  type FiltroLeadsVencidos,
} from "../src/lib/limpezaLgpd.ts";

test("modo de simulação só liga com o valor exato 'true'", () => {
  assert.equal(modoSimulacaoLimpeza({ CENTRAL_LGPD_DRY_RUN: "true" }), true);
  assert.equal(modoSimulacaoLimpeza({ CENTRAL_LGPD_DRY_RUN: "TRUE" }), false);
  assert.equal(modoSimulacaoLimpeza({ CENTRAL_LGPD_DRY_RUN: "1" }), false);
  assert.equal(modoSimulacaoLimpeza({ CENTRAL_LGPD_DRY_RUN: "" }), false);
  assert.equal(modoSimulacaoLimpeza({}), false);
});

test("corte da limpeza: 24 meses para trás e nunca FECHADO", () => {
  const agora = new Date("2027-01-02T12:00:00Z");
  assert.equal(dataLimiteLimpeza(agora).toISOString(), "2025-01-02T12:00:00.000Z");
  assert.equal(LIMITE_MESES_LGPD, 24);
});

test("dry-run NÃO exclui nada e devolve o relatório por status e faixa", async () => {
  const agora = new Date("2027-01-02T12:00:00Z");
  const vencido = (meses: number, status: string) => {
    const d = new Date(agora);
    d.setMonth(d.getMonth() - meses);
    return { status, atualizadoEm: d };
  };

  let exclusoes = 0;
  let filtroDaBusca: FiltroLeadsVencidos | undefined;
  const resultado = await executarLimpezaLgpd(
    {
      buscarVencidos: async (where) => {
        filtroDaBusca = where;
        return [vencido(25, "NOVO"), vencido(30, "NOVO"), vencido(40, "CONTATADO"), vencido(50, "PERDIDO")];
      },
      excluirVencidos: async () => {
        exclusoes++;
        return { count: 99 };
      },
    },
    { CENTRAL_LGPD_DRY_RUN: "true" },
    agora
  );

  assert.equal(exclusoes, 0, "dry-run não pode chamar a exclusão");
  assert.equal(resultado.simulacao, true);
  if (resultado.simulacao) {
    assert.equal(resultado.leadsQueSeriamRemovidos, 4);
    assert.deepEqual(resultado.porStatus, { NOVO: 2, CONTATADO: 1, PERDIDO: 1 });
    assert.deepEqual(resultado.porFaixaMeses, { "24-35": 2, "36-47": 1, "48+": 1 });
    assert.equal(resultado.limiteMeses, 24);
  }
  assert.deepEqual(filtroDaBusca?.status, { not: "FECHADO" });
  assert.equal(filtroDaBusca?.atualizadoEm.lt.toISOString(), "2025-01-02T12:00:00.000Z");
});

test("sem dry-run, exclui de verdade e não roda a seleção do relatório", async () => {
  let buscas = 0;
  let filtroDaExclusao: FiltroLeadsVencidos | undefined;
  const resultado = await executarLimpezaLgpd(
    {
      buscarVencidos: async () => {
        buscas++;
        return [];
      },
      excluirVencidos: async (where) => {
        filtroDaExclusao = where;
        return { count: 7 };
      },
    },
    {},
    new Date("2027-01-02T12:00:00Z")
  );

  assert.equal(buscas, 0);
  assert.equal(resultado.simulacao, false);
  if (!resultado.simulacao) {
    assert.equal(resultado.leadsRemovidos, 7);
    assert.equal(resultado.limiteMeses, 24);
  }
  assert.deepEqual(filtroDaExclusao?.status, { not: "FECHADO" });
});
