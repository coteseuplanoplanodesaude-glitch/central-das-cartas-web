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

test("versão gravada é a do servidor; versão diferente é recusada (A5, correção 1)", async () => {
  const { versaoAceita } = await import("../src/lib/consentimentoLead.ts");
  assert.equal(versaoAceita({}), VERSAO_POLITICA);
  assert.equal(versaoAceita({ consentimentoVersao: VERSAO_POLITICA }), VERSAO_POLITICA);
  for (const v of ["2026-12-22", "2026-12-28", "", "x".repeat(40), 20261229, null, {}]) assert.equal(versaoAceita({ consentimentoVersao: v }), null, String(v));
});

test("chaves da trava espelham a busca de repetido e saem em ordem fixa (A5, correção 2)", async () => {
  const { chavesTravaLead } = await import("../src/lib/consentimentoLead.ts");
  const a = chavesTravaLead("COMPRAR", "a@exemplo.invalid", "11999990000");
  assert.deepEqual(a, ["lead:COMPRAR:email:a@exemplo.invalid", "lead:COMPRAR:telefone:11999990000"]);
  assert.deepEqual(a, [...a].sort());
  assert.notDeepEqual(chavesTravaLead("VENDER", "a@exemplo.invalid", "11999990000"), a, "interesse diferente não disputa a mesma trava");
});

test("a rota grava a versão do servidor e confere repetido sob trava, na mesma transação", async () => {
  const { readFileSync } = await import("node:fs");
  const rota = readFileSync(new URL("../src/app/api/leads/route.ts", import.meta.url), "utf8");
  assert.doesNotMatch(rota, /body\.consentimentoVersao/, "a rota não grava o texto do navegador");
  const tx = rota.indexOf("prisma.$transaction"), trava = rota.indexOf("pg_advisory_xact_lock"), busca = rota.indexOf("tx.lead.findFirst"), grava = rota.indexOf("tx.lead.create");
  assert.ok(tx > 0 && tx < trava && trava < busca && busca < grava, "trava, busca e gravação dentro da transação, nessa ordem");
  assert.doesNotMatch(rota, /prisma\.lead\.(findFirst|create)\(/, "nada de busca ou gravação fora da transação");
  const pagina = readFileSync(new URL("../src/app/privacidade/page.tsx", import.meta.url), "utf8");
  assert.match(pagina, /const VERSAO = VERSAO_POLITICA;/, "a página mostra a mesma versão que o servidor grava");
});
