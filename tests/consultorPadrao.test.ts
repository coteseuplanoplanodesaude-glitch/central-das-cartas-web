import { test } from "node:test";
import assert from "node:assert/strict";
import { consultorPadraoId, resolverConsultorPadrao } from "../src/lib/consultorPadrao.ts";

// O valor que resolverConsultorPadrao devolve é exatamente o que a rota
// POST /api/leads passa como `consultorId` no lead.create (null vira
// undefined = campo não preenchido). Estes testes cobrem essa decisão.

test("sem a variável, nenhum consultor é atribuído e a busca nem é chamada", async () => {
  let buscas = 0;
  const buscar = async () => {
    buscas++;
    return { id: "cons_1", ativo: true };
  };
  assert.equal(consultorPadraoId({}), null);
  assert.equal(consultorPadraoId({ CENTRAL_CONSULTOR_PADRAO_ID: "" }), null);
  assert.equal(consultorPadraoId({ CENTRAL_CONSULTOR_PADRAO_ID: "   " }), null);
  assert.equal(await resolverConsultorPadrao({}, buscar), null);
  assert.equal(buscas, 0);
});

test("com a variável e consultor ativo, o consultorId sai preenchido", async () => {
  const env = { CENTRAL_CONSULTOR_PADRAO_ID: "  cons_42  " };
  assert.equal(consultorPadraoId(env), "cons_42");
  const consultorId = await resolverConsultorPadrao(env, async (id) => {
    assert.equal(id, "cons_42");
    return { id: "cons_42", ativo: true };
  });
  assert.equal(consultorId, "cons_42");
});

test("com a variável mas consultor inexistente ou inativo, não atribui (fail-soft)", async () => {
  const env = { CENTRAL_CONSULTOR_PADRAO_ID: "cons_sumido" };
  assert.equal(await resolverConsultorPadrao(env, async () => null), null);
  assert.equal(
    await resolverConsultorPadrao(env, async () => ({ id: "cons_sumido", ativo: false })),
    null,
  );
});
