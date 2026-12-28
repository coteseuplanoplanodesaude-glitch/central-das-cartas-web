import { test } from "node:test";
import assert from "node:assert/strict";
import { bancoConfigurado, inicioJanelaDuplicado, temConsentimento, JANELA_DUPLICADO_MS, VERSAO_POLITICA } from "../src/lib/consentimentoLead.ts";

test("consentimento só com true literal", () => {
  assert.equal(temConsentimento({ consentimento: true }), true);
  for (const v of [undefined, false, "true", "on", 1, null]) assert.equal(temConsentimento({ consentimento: v }), false, String(v));
});

test("sem DATABASE_URL o banco conta como ausente (fail-closed)", () => {
  assert.equal(bancoConfigurado({}), false);
  assert.equal(bancoConfigurado({ DATABASE_URL: "  " }), false);
  assert.equal(bancoConfigurado({ DATABASE_URL: "postgresql://x" }), true);
});

test("janela de repetição de 24 horas", () => {
  const agora = new Date("2026-12-28T12:00:00Z");
  assert.equal(agora.getTime() - inicioJanelaDuplicado(agora).getTime(), JANELA_DUPLICADO_MS);
  assert.equal(JANELA_DUPLICADO_MS, 86_400_000);
  assert.match(VERSAO_POLITICA, /^\d{4}-\d{2}-\d{2}$/);
});
