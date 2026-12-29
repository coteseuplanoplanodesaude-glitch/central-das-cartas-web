import { test } from "node:test";
import assert from "node:assert/strict";
import { destinoMcc, encaminharLeadMcc, payloadMcc, temperaturaDoScore } from "../src/lib/mccLead.ts";

const PERMITIDOS = new Set(["brand","tenantId","correlationId","submissionId","externalId","nome","telefone","email","origem","campanhaId","utmSource","utmMedium","utmCampaign","utmContent","utmTerm","landingPage","paginaOrigem","produtoInteresse","contentId","ctaId","temperatura","consentimentoOrigem"]);
const lead = { id: "lead_1", nome: " Pessoa Teste ", email: "Teste@Example.com", telefone: "21900000000", tipoInteresse: "VENDER", tipoConsorcio: "IMOVEL", score: 70 };

test("payload só usa campos aceitos pelo MCC", () => {
  const p = payloadMcc(lead);
  for (const k of Object.keys(p)) assert.ok(PERMITIDOS.has(k), k);
  assert.equal(p.brand, "central-das-cartas");
  assert.equal(p.externalId, "central-site:lead_1");
  assert.equal(p.email, "teste@example.com");
  assert.equal(p.paginaOrigem, "/vender");
  assert.equal(p.temperatura, "quente");
  assert.ok(p.consentimentoOrigem.length > 0 && p.consentimentoOrigem.length <= 500);
  assert.ok(p.origem.length <= 160);
});

test("temperatura pelas faixas do score", () => {
  assert.equal(temperaturaDoScore(35), "morno");
  assert.equal(temperaturaDoScore(10), "frio");
});

test("desligado sem URL e token, e só aceita https", () => {
  assert.equal(destinoMcc({}), null);
  assert.equal(destinoMcc({ MCC_SITE_LEAD_INGEST_URL: "http://x.test/api", MCC_SITE_LEAD_INGEST_TOKEN: "t" }), null);
  assert.equal(destinoMcc({ MCC_SITE_LEAD_INGEST_URL: "https://mcc.test/api/integracoes/leads/site", MCC_SITE_LEAD_INGEST_TOKEN: "t" })?.url, "https://mcc.test/api/integracoes/leads/site?brand=central-das-cartas");
});

test("envia Bearer e não derruba em falha", async () => {
  const env = { MCC_SITE_LEAD_INGEST_URL: "https://mcc.test/api/integracoes/leads/site", MCC_SITE_LEAD_INGEST_TOKEN: "tok" };
  let visto: RequestInit | undefined;
  const ok = await encaminharLeadMcc(lead, env, (async (_u: unknown, init?: RequestInit) => { visto = init; return new Response("{}", { status: 201 }); }) as typeof fetch);
  assert.equal(ok, "enviado");
  assert.equal((visto?.headers as Record<string, string>).Authorization, "Bearer tok");
  const recusa = await encaminharLeadMcc(lead, env, (async () => new Response("{}", { status: 401 })) as typeof fetch);
  assert.equal(recusa, "falhou");
  const erro = await encaminharLeadMcc(lead, env, (async () => { throw new Error("rede"); }) as typeof fetch);
  assert.equal(erro, "falhou");
  assert.equal(await encaminharLeadMcc(lead, {}), "desligado");
});

const preview = {
  VERCEL_ENV: "preview",
  MCC_PREVIEW_AUTOMATION_SECRET: "automacao-teste",
  MCC_SITE_LEAD_INGEST_TOKEN: "token-teste",
  MCC_SITE_LEAD_INGEST_URL: "https://marketing-command-center-git-homolog-diretor-ai-coteseuplano.vercel.app/api/integracoes/leads/site",
};
const sintetico = { ...lead, email: "a7-001@example.com" };

test("A7: sem segredo, domínio errado ou contato comum, não faz requisição", async () => {
  let chamadas = 0;
  const simular = async () => { chamadas++; return new Response(); };
  for (const MCC_SITE_LEAD_INGEST_URL of ["", "invalida", "https://outro.test", preview.MCC_SITE_LEAD_INGEST_URL + "/outra"]) {
    assert.equal(await encaminharLeadMcc(sintetico, { ...preview, MCC_SITE_LEAD_INGEST_URL }, simular), "desligado");
  }
  assert.equal(await encaminharLeadMcc(lead, preview, simular), "desligado");
  assert.equal(await encaminharLeadMcc(sintetico, { ...preview, MCC_PREVIEW_AUTOMATION_SECRET: "" }, simular), "desligado");
  assert.equal(chamadas, 0);
});

test("A7: Preview usa automação sem redirect, nome original ou telefone", async () => {
  const resultado = await encaminharLeadMcc(sintetico, preview, async (url, init) => {
    assert.equal(url, preview.MCC_SITE_LEAD_INGEST_URL + "?brand=central-das-cartas");
    assert.equal(init?.redirect, "error");
    assert.equal(new Headers(init?.headers).get("x-vercel-protection-bypass"), "automacao-teste");
    const p = JSON.parse(String(init?.body));
    assert.equal(p.brand, "central-das-cartas");
    assert.equal(p.nome, "Teste Central A7");
    assert.equal("telefone" in p, false);
    assert.equal(p.externalId, "central-site:lead_1");
    return new Response("{}", {status: 201});
  });
  assert.equal(resultado, "enviado");
});

test("fora de Preview o transporte simulado não recebe a credencial de automação", async () => {
  assert.equal(await encaminharLeadMcc(lead, { ...preview, VERCEL_ENV: "development" }, async (_, init) => {
    assert.equal(new Headers(init?.headers).has("x-vercel-protection-bypass"), false);
    assert.equal(JSON.parse(String(init?.body)).telefone, lead.telefone);
    return new Response();
  }), "enviado");
});
