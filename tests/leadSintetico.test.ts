import { test } from "node:test";
import assert from "node:assert/strict";
import {
  alternarSinteticoLead,
  condicaoSelecaoFollowUp,
  dadosSinteticoNaCriacao,
  ehOrigemDeTeste,
} from "../src/lib/leadSintetico.ts";

test("sinal de entrada: origem com prefixo de teste", () => {
  assert.equal(ehOrigemDeTeste("teste-ensaio"), true);
  assert.equal(ehOrigemDeTeste("teste-homologacao-0201"), true);
  assert.equal(ehOrigemDeTeste("TESTE-revisao"), true);
  assert.equal(ehOrigemDeTeste("site"), false);
  assert.equal(ehOrigemDeTeste("google"), false);
  assert.equal(ehOrigemDeTeste("testemunho"), false);
  assert.equal(ehOrigemDeTeste(null), false);
  assert.equal(ehOrigemDeTeste(undefined), false);
  assert.equal(ehOrigemDeTeste(""), false);
});

test("criação com origem de teste grava a flag persistente", () => {
  assert.deepEqual(dadosSinteticoNaCriacao("teste-ensaio"), { sintetico: true });
});

test("criação comum não grava a flag", () => {
  assert.deepEqual(dadosSinteticoNaCriacao("site"), { sintetico: false });
  assert.deepEqual(dadosSinteticoNaCriacao(undefined), { sintetico: false });
  assert.deepEqual(dadosSinteticoNaCriacao(null), { sintetico: false });
});

test("follow-up seleciona só leads reais, pela flag — não pelo prefixo", () => {
  const limite = new Date("2027-01-02T10:00:00.000Z");
  const condicao = condicaoSelecaoFollowUp(limite);
  // A exclusão é o campo gravado: um lead flagado é ignorado mesmo que a
  // origem não tenha prefixo nenhum, e a condição nem menciona a origem.
  assert.equal(condicao.sintetico, false);
  assert.equal("origem" in condicao, false);
  assert.equal(condicao.status, "NOVO");
  assert.equal(condicao.followUpEnviadoEm, null);
  assert.deepEqual(condicao.criadoEm, { lt: limite });
});

test("admin marca lead comum como sintético", async () => {
  const gravados: Array<{ id: string; sintetico: boolean }> = [];
  const resultado = await alternarSinteticoLead("lead_1", {
    buscar: async (id) => ({ id, sintetico: false }),
    atualizar: async (id, sintetico) => {
      gravados.push({ id, sintetico });
    },
  });
  assert.deepEqual(resultado, { id: "lead_1", sintetico: true });
  assert.deepEqual(gravados, [{ id: "lead_1", sintetico: true }]);
});

test("admin desmarca lead sintético", async () => {
  const gravados: Array<{ id: string; sintetico: boolean }> = [];
  const resultado = await alternarSinteticoLead("lead_2", {
    buscar: async (id) => ({ id, sintetico: true }),
    atualizar: async (id, sintetico) => {
      gravados.push({ id, sintetico });
    },
  });
  assert.deepEqual(resultado, { id: "lead_2", sintetico: false });
  assert.deepEqual(gravados, [{ id: "lead_2", sintetico: false }]);
});

test("admin não atualiza lead inexistente", async () => {
  let atualizou = false;
  const resultado = await alternarSinteticoLead("nao_existe", {
    buscar: async () => null,
    atualizar: async () => {
      atualizou = true;
    },
  });
  assert.equal(resultado, null);
  assert.equal(atualizou, false);
});
