import { test } from "node:test";
import assert from "node:assert/strict";
import {
  ESPERAS_MCC_MS,
  MAX_TENTATIVAS_MCC,
  enfileirarEntregaMcc,
  esperaAposFalhaMs,
  processarEntregasMcc,
  type EntregaMccRegistro,
  type LojaEntregasMcc,
} from "../src/lib/mccEntrega.ts";
import { notificarFalhaDefinitivaMcc } from "../src/lib/notifications.ts";
import type { LeadParaMcc } from "../src/lib/mccLead.ts";

const ENV_MCC = {
  MCC_SITE_LEAD_INGEST_URL: "https://mcc.test/api/integracoes/leads/site",
  MCC_SITE_LEAD_INGEST_TOKEN: "tok",
};

const lead: LeadParaMcc = {
  id: "lead_1",
  nome: "Pessoa Teste",
  email: "teste@example.com",
  telefone: "21900000000",
  tipoInteresse: "COMPRAR",
  tipoConsorcio: "IMOVEL",
  score: 70,
};

// ---------- enfileiramento ----------

/** Tx falsa que simula a unicidade do leadId: upsert repetido não duplica. */
function txFalsa() {
  const registros = new Map<string, { leadId: string }>();
  return {
    registros,
    mccEntrega: {
      async upsert(args: { where: { leadId: string }; create: { leadId: string } }) {
        if (!registros.has(args.where.leadId)) registros.set(args.where.leadId, args.create);
        return registros.get(args.where.leadId);
      },
    },
  };
}

test("enfileira uma vez só por lead, mesmo chamando duas vezes", async () => {
  const tx = txFalsa();
  assert.equal(await enfileirarEntregaMcc(tx, "lead_1", ENV_MCC), true);
  assert.equal(await enfileirarEntregaMcc(tx, "lead_1", ENV_MCC), true);
  assert.equal(tx.registros.size, 1);
});

test("MCC desligado não enfileira nada", async () => {
  const tx = txFalsa();
  assert.equal(await enfileirarEntregaMcc(tx, "lead_1", {}), false);
  assert.equal(
    await enfileirarEntregaMcc(tx, "lead_1", { MCC_SITE_LEAD_INGEST_URL: "https://mcc.test/api" }),
    false
  );
  assert.equal(tx.registros.size, 0);
});

// ---------- processador ----------

interface EstadoFake {
  entregas: EntregaMccRegistro[];
  leads: Map<string, LeadParaMcc>;
}

function lojaFalsa(estado: EstadoFake): LojaEntregasMcc {
  const achar = (id: string) => {
    const e = estado.entregas.find((x) => x.id === id);
    assert.ok(e, `entrega ${id} deveria existir`);
    return e;
  };
  return {
    async pendentesVencidas(agora, limite) {
      return estado.entregas
        .filter((e) => e.status === "PENDENTE" && e.proximaTentativaEm <= agora)
        .slice(0, limite);
    },
    async buscarLead(leadId) {
      return estado.leads.get(leadId) ?? null;
    },
    async marcarEnviada(id, em) {
      const e = achar(id);
      e.status = "ENVIADA";
      e.enviadaEm = em;
      e.ultimoErro = null;
    },
    async registrarFalha(id, dados) {
      const e = achar(id);
      e.tentativas = dados.tentativas;
      e.ultimoErro = dados.ultimoErro;
      if (dados.definitiva) e.status = "FALHA_DEFINITIVA";
      else if (dados.proximaTentativaEm) e.proximaTentativaEm = dados.proximaTentativaEm;
    },
    async reagendarSemQueimarTentativa(id, proximaTentativaEm) {
      achar(id).proximaTentativaEm = proximaTentativaEm;
    },
  };
}

function entregaBase(parcial: Partial<EntregaMccRegistro> = {}): EntregaMccRegistro {
  return {
    id: "ent_1",
    leadId: "lead_1",
    status: "PENDENTE",
    tentativas: 0,
    proximaTentativaEm: new Date(0),
    ultimoErro: null,
    enviadaEm: null,
    ...parcial,
  };
}

test("sucesso marca ENVIADA com enviadaEm", async () => {
  const estado: EstadoFake = { entregas: [entregaBase()], leads: new Map([["lead_1", lead]]) };
  const agora = new Date("2027-01-02T12:00:00Z");
  const r = await processarEntregasMcc({ loja: lojaFalsa(estado), enviar: async () => "enviado", agora });
  assert.equal(r.enviadas, 1);
  assert.equal(estado.entregas[0].status, "ENVIADA");
  assert.equal(estado.entregas[0].enviadaEm?.getTime(), agora.getTime());
});

test("pendente ainda não vencida não é processada", async () => {
  const futuro = new Date(Date.now() + 60_000);
  const estado: EstadoFake = {
    entregas: [entregaBase({ proximaTentativaEm: futuro })],
    leads: new Map([["lead_1", lead]]),
  };
  let envios = 0;
  const r = await processarEntregasMcc({
    loja: lojaFalsa(estado),
    enviar: async () => { envios++; return "enviado"; },
  });
  assert.equal(r.processadas, 0);
  assert.equal(envios, 0);
});

test("falhas escalam as esperas e param no limite, com alerta na definitiva", async () => {
  const estado: EstadoFake = { entregas: [entregaBase()], leads: new Map([["lead_1", lead]]) };
  const loja = lojaFalsa(estado);
  const alertas: Array<{ entrega: EntregaMccRegistro; lead: LeadParaMcc | null }> = [];
  let agora = new Date("2027-01-02T12:00:00Z");

  for (let falha = 1; falha < MAX_TENTATIVAS_MCC; falha++) {
    const r = await processarEntregasMcc({
      loja,
      enviar: async () => "falhou",
      alertarFalhaDefinitiva: async (entrega, l) => { alertas.push({ entrega, lead: l }); },
      agora,
    });
    const e = estado.entregas[0];
    assert.equal(r.reagendadas, 1, `falha ${falha} deveria reagendar`);
    assert.equal(e.status, "PENDENTE");
    assert.equal(e.tentativas, falha);
    // A próxima tentativa só vence depois da espera da escada.
    assert.equal(e.proximaTentativaEm.getTime(), agora.getTime() + ESPERAS_MCC_MS[falha - 1]);
    assert.equal(alertas.length, 0);
    agora = e.proximaTentativaEm;
  }

  const r = await processarEntregasMcc({
    loja,
    enviar: async () => "falhou",
    alertarFalhaDefinitiva: async (entrega, l) => { alertas.push({ entrega, lead: l }); },
    agora,
  });
  const e = estado.entregas[0];
  assert.equal(r.falhasDefinitivas, 1);
  assert.equal(e.status, "FALHA_DEFINITIVA");
  assert.equal(e.tentativas, MAX_TENTATIVAS_MCC);
  assert.ok(e.ultimoErro);
  assert.equal(alertas.length, 1);
  assert.equal(alertas[0].entrega.leadId, "lead_1");
  assert.equal(alertas[0].lead?.id, "lead_1");

  // Definitiva não volta a ser processada.
  const depois = await processarEntregasMcc({ loja, enviar: async () => "enviado", agora: new Date(agora.getTime() + 999 * 24 * 3600 * 1000) });
  assert.equal(depois.processadas, 0);
});

test("escada de esperas: 5 min, 30 min, 2 h, 6 h", () => {
  assert.equal(esperaAposFalhaMs(1), 5 * 60 * 1000);
  assert.equal(esperaAposFalhaMs(2), 30 * 60 * 1000);
  assert.equal(esperaAposFalhaMs(3), 2 * 3600 * 1000);
  assert.equal(esperaAposFalhaMs(4), 6 * 3600 * 1000);
});

test("MCC desligado no processamento reagenda sem queimar tentativa", async () => {
  const estado: EstadoFake = { entregas: [entregaBase()], leads: new Map([["lead_1", lead]]) };
  const agora = new Date("2027-01-02T12:00:00Z");
  const r = await processarEntregasMcc({ loja: lojaFalsa(estado), enviar: async () => "desligado", agora });
  const e = estado.entregas[0];
  assert.equal(r.desligadas, 1);
  assert.equal(e.status, "PENDENTE");
  assert.equal(e.tentativas, 0);
  assert.ok(e.proximaTentativaEm.getTime() > agora.getTime());
});

test("falha do alerta não derruba o processamento", async () => {
  const estado: EstadoFake = {
    entregas: [entregaBase({ tentativas: MAX_TENTATIVAS_MCC - 1 })],
    leads: new Map([["lead_1", lead]]),
  };
  const r = await processarEntregasMcc({
    loja: lojaFalsa(estado),
    enviar: async () => "falhou",
    alertarFalhaDefinitiva: async () => { throw new Error("resend fora"); },
    agora: new Date(),
  });
  assert.equal(r.falhasDefinitivas, 1);
  assert.equal(estado.entregas[0].status, "FALHA_DEFINITIVA");
});

// ---------- alerta real (notifications.ts) ----------

test("alerta de falha definitiva: envia ao LEADS_NOTIFICATION_EMAIL e respeita a ausência de configuração", async () => {
  const envAntes = { ...process.env };
  try {
    delete process.env.RESEND_API_KEY;
    delete process.env.LEADS_NOTIFICATION_EMAIL;
    let chamadas = 0;
    const semConfig = await notificarFalhaDefinitivaMcc(
      lead,
      { leadId: "lead_1", tentativas: 5, ultimoErro: "erro x" },
      (async () => { chamadas++; return new Response("{}"); }) as typeof fetch
    );
    assert.equal(semConfig, false);
    assert.equal(chamadas, 0);

    process.env.RESEND_API_KEY = "chave-teste";
    process.env.LEADS_NOTIFICATION_EMAIL = "operacao@example.com";
    let visto: { url: string; body: string } | undefined;
    const comConfig = await notificarFalhaDefinitivaMcc(
      lead,
      { leadId: "lead_1", tentativas: 5, ultimoErro: "erro x" },
      (async (url: unknown, init?: RequestInit) => {
        visto = { url: String(url), body: String(init?.body ?? "") };
        return new Response("{}", { status: 200 });
      }) as typeof fetch
    );
    assert.equal(comConfig, true);
    assert.equal(visto?.url, "https://api.resend.com/emails");
    assert.ok(visto?.body.includes("operacao@example.com"));
    assert.ok(visto?.body.includes("Falha definitiva"));

    const recusado = await notificarFalhaDefinitivaMcc(
      lead,
      { leadId: "lead_1", tentativas: 5, ultimoErro: "erro x" },
      (async () => new Response("{}", { status: 500 })) as typeof fetch
    );
    assert.equal(recusado, false);
  } finally {
    process.env = envAntes;
  }
});
