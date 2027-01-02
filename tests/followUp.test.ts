import { test } from "node:test";
import assert from "node:assert/strict";
import { notificarLeadSemResposta } from "../src/lib/notifications.ts";
import { processarFollowUps, type LeadParadoFollowUp } from "../src/lib/followUp.ts";

// Regressão do achado da homologação: o cron marcava followUpEnviadoEm
// mesmo quando a notificação era pulada por falta de configuração do
// Resend — o lead ficava "lembrado" sem ninguém ter sido alertado, e
// nunca seria alertado de novo. Agora só marca envio efetivo.

const leadBase = {
  nome: "Pessoa Teste",
  telefone: "21900000000",
  email: "teste@example.com",
  tipoInteresse: "COMPRAR",
  tipoConsorcio: "IMOVEL",
  minutosParado: 45,
};

const AGORA = new Date("2027-01-02T12:00:00Z").getTime();
const leadParado: LeadParadoFollowUp = {
  id: "lead_1",
  nome: leadBase.nome,
  telefone: leadBase.telefone,
  email: leadBase.email,
  tipoInteresse: leadBase.tipoInteresse,
  tipoConsorcio: leadBase.tipoConsorcio,
  criadoEm: new Date(AGORA - 45 * 60000),
};

/** Roda fn com process.env e globalThis.fetch substituídos, restaurando
 * tudo no fim (a função real lê as variáveis e o fetch globais). */
async function comAmbiente(
  env: Record<string, string | undefined>,
  fetchFalso: typeof fetch,
  fn: () => Promise<void>
) {
  const chaves = ["RESEND_API_KEY", "LEADS_NOTIFICATION_EMAIL"] as const;
  const envAntes = Object.fromEntries(chaves.map((k) => [k, process.env[k]]));
  const fetchAntes = globalThis.fetch;
  for (const k of chaves) {
    if (env[k] === undefined) delete process.env[k];
    else process.env[k] = env[k];
  }
  globalThis.fetch = fetchFalso;
  try {
    await fn();
  } finally {
    for (const k of chaves) {
      if (envAntes[k] === undefined) delete process.env[k];
      else process.env[k] = envAntes[k];
    }
    globalThis.fetch = fetchAntes;
  }
}

const ENV_CONFIGURADO = {
  RESEND_API_KEY: "chave-teste",
  LEADS_NOTIFICATION_EMAIL: "consultor@example.com",
};

test("sem configuração do Resend: notificação é pulada com motivo, sem chamar a API", async () => {
  let chamadas = 0;
  await comAmbiente({}, (async () => { chamadas++; return new Response("{}"); }) as typeof fetch, async () => {
    const r = await notificarLeadSemResposta(leadBase);
    assert.equal(r.enviado, false);
    if (!r.enviado) assert.match(r.motivo, /não configurados/);
  });
  assert.equal(chamadas, 0);
});

test("com envio bem-sucedido: notificação confirma o envio", async () => {
  let visto: { url: unknown; init?: RequestInit } | undefined;
  const fetchOk = (async (url: unknown, init?: RequestInit) => {
    visto = { url, init };
    return new Response(JSON.stringify({ id: "email_1" }), { status: 200 });
  }) as typeof fetch;
  await comAmbiente(ENV_CONFIGURADO, fetchOk, async () => {
    const r = await notificarLeadSemResposta(leadBase);
    assert.deepEqual(r, { enviado: true });
  });
  assert.equal(visto?.url, "https://api.resend.com/emails");
  assert.equal((visto?.init?.headers as Record<string, string>).Authorization, "Bearer chave-teste");
});

test("Resend recusa (HTTP 500): notificação devolve pulado com o motivo", async () => {
  const fetch500 = (async () => new Response("erro interno", { status: 500 })) as typeof fetch;
  await comAmbiente(ENV_CONFIGURADO, fetch500, async () => {
    const r = await notificarLeadSemResposta(leadBase);
    assert.equal(r.enviado, false);
    if (!r.enviado) assert.match(r.motivo, /HTTP 500/);
  });
});

test("erro de rede ao chamar o Resend: notificação devolve pulado com o motivo", async () => {
  const fetchErro = (async () => { throw new Error("rede fora"); }) as typeof fetch;
  await comAmbiente(ENV_CONFIGURADO, fetchErro, async () => {
    const r = await notificarLeadSemResposta(leadBase);
    assert.equal(r.enviado, false);
    if (!r.enviado) assert.match(r.motivo, /erro ao chamar a API do Resend/);
  });
});

test("cron sem configuração: lead NÃO é marcado, conta como pulado e segue elegível", async () => {
  const marcados: string[] = [];
  let resumo: Awaited<ReturnType<typeof processarFollowUps>> | undefined;
  // Ambiente explicitamente sem as variáveis do Resend (determinístico,
  // qualquer que seja o ambiente de quem roda a suíte):
  await comAmbiente({}, (async () => new Response("{}")) as typeof fetch, async () => {
    resumo = await processarFollowUps([leadParado], {
      agora: () => AGORA,
      notificar: async (lead) => {
        assert.equal(lead.minutosParado, 45);
        // A função real, sem env de Resend, pula o envio:
        return notificarLeadSemResposta(lead);
      },
      marcarEnviado: async (id) => { marcados.push(id); },
    });
  });
  // O envio foi pulado: nada de followUpEnviadoEm — o lead continua
  // elegível (followUpEnviadoEm null) ao próximo ciclo.
  assert.deepEqual(marcados, []);
  assert.equal(resumo?.verificados, 1);
  assert.equal(resumo?.lembretesEnviados, 0);
  assert.equal(resumo?.lembretesPulados.length, 1);
  assert.equal(resumo?.lembretesPulados[0].leadId, "lead_1");
  assert.match(resumo?.lembretesPulados[0].motivo ?? "", /não configurados/);
});

test("cron com envio real: marca uma única vez e conta como enviado", async () => {
  const marcados: string[] = [];
  const resumo = await processarFollowUps([leadParado], {
    agora: () => AGORA,
    notificar: async () => ({ enviado: true }),
    marcarEnviado: async (id) => { marcados.push(id); },
  });
  assert.deepEqual(marcados, ["lead_1"]);
  assert.equal(resumo.lembretesEnviados, 1);
  assert.deepEqual(resumo.lembretesPulados, []);
});

test("cron com erro no envio: lead não é marcado e o motivo aparece no resumo", async () => {
  const marcados: string[] = [];
  const resumo = await processarFollowUps([leadParado], {
    agora: () => AGORA,
    notificar: async () => ({ enviado: false, motivo: "Resend respondeu HTTP 500" }),
    marcarEnviado: async (id) => { marcados.push(id); },
  });
  assert.deepEqual(marcados, []);
  assert.equal(resumo.lembretesEnviados, 0);
  assert.deepEqual(resumo.lembretesPulados, [{ leadId: "lead_1", motivo: "Resend respondeu HTTP 500" }]);
});

test("cron misto: só o lead efetivamente enviado é marcado", async () => {
  const outro: LeadParadoFollowUp = { ...leadParado, id: "lead_2" };
  const marcados: string[] = [];
  const resumo = await processarFollowUps([leadParado, outro], {
    agora: () => AGORA,
    notificar: async (lead) =>
      lead.id === "lead_1"
        ? { enviado: true }
        : { enviado: false, motivo: "RESEND_API_KEY ou LEADS_NOTIFICATION_EMAIL não configurados" },
    marcarEnviado: async (id) => { marcados.push(id); },
  });
  assert.deepEqual(marcados, ["lead_1"]);
  assert.equal(resumo.verificados, 2);
  assert.equal(resumo.lembretesEnviados, 1);
  assert.equal(resumo.lembretesPulados.length, 1);
  assert.equal(resumo.lembretesPulados[0].leadId, "lead_2");
});
