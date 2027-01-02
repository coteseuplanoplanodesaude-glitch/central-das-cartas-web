import { test } from "node:test";
import assert from "node:assert/strict";
import { notificarLeadSemResposta, type ResultadoEnvioFollowUp } from "../src/lib/notifications.ts";
import { processarFollowUps, type LeadParadoFollowUp } from "../src/lib/followUp.ts";

// Regressão do achado da homologação: o cron marcava followUpEnviadoEm
// mesmo quando a notificação era pulada por falta de configuração do
// Resend — o lead ficava "lembrado" sem ninguém ter sido alertado, e
// nunca seria alertado de novo. Agora só marca envio efetivo.
//
// Regressão de concorrência: duas invocações simultâneas do cron podiam
// selecionar o mesmo lead e disparar duas notificações. Agora o lead é
// reivindicado atomicamente antes do envio (a reivindicação reusa o
// próprio followUpEnviadoEm) e só quem vence a corrida notifica; se o
// envio falha ou é pulado, a reivindicação é desfeita e o lead volta a
// ser elegível.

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

/** Banco falso em memória (followUpEnviadoEm por lead) pras
 * dependências de reivindicação do núcleo. A reivindicação decide de
 * forma síncrona dentro da função async (sem await antes de gravar), o
 * que reproduz a atomicidade do updateMany condicional da rota real:
 * duas execuções concorrentes nunca vencem a corrida pelo mesmo lead.
 * E desfazer só limpa a marca quando ela ainda é o carimbo que a
 * própria reivindicação gravou — como o updateMany com where no
 * carimbo da rota. */
function criarBancoFalso(ids: string[]) {
  const marcas = new Map<string, Date | null>(ids.map((id) => [id, null]));
  const carimbos = new Map<string, Date>();
  return {
    marcas,
    reivindicar: async (id: string): Promise<boolean> => {
      if (marcas.get(id)) return false;
      const carimbo = new Date();
      marcas.set(id, carimbo);
      carimbos.set(id, carimbo);
      return true;
    },
    desfazerReivindicacao: async (id: string): Promise<void> => {
      if (carimbos.has(id) && marcas.get(id) === carimbos.get(id)) {
        marcas.set(id, null);
      }
    },
  };
}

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
  RESEND_API_KEY: "re_teste",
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
  assert.equal((visto?.init?.headers as Record<string, string>).Authorization, "Bearer re_teste");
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
  const banco = criarBancoFalso(["lead_1"]);
  let resumo: Awaited<ReturnType<typeof processarFollowUps>> | undefined;
  // Ambiente explicitamente sem as variáveis do Resend (determinístico,
  // qualquer que seja o ambiente de quem roda a suíte):
  await comAmbiente({}, (async () => new Response("{}")) as typeof fetch, async () => {
    resumo = await processarFollowUps([leadParado], {
      agora: () => AGORA,
      reivindicar: banco.reivindicar,
      desfazerReivindicacao: banco.desfazerReivindicacao,
      notificar: async (lead) => {
        assert.equal(lead.minutosParado, 45);
        // A função real, sem env de Resend, pula o envio:
        return notificarLeadSemResposta(lead);
      },
    });
  });
  // O envio foi pulado: a reivindicação foi desfeita — followUpEnviadoEm
  // null, o lead continua elegível ao próximo ciclo.
  assert.equal(banco.marcas.get("lead_1"), null);
  assert.equal(resumo?.verificados, 1);
  assert.equal(resumo?.lembretesEnviados, 0);
  assert.equal(resumo?.lembretesPulados.length, 1);
  assert.equal(resumo?.lembretesPulados[0].leadId, "lead_1");
  assert.match(resumo?.lembretesPulados[0].motivo ?? "", /não configurados/);
});

test("cron com envio real: marca uma única vez e conta como enviado", async () => {
  const banco = criarBancoFalso(["lead_1"]);
  const resumo = await processarFollowUps([leadParado], {
    agora: () => AGORA,
    reivindicar: banco.reivindicar,
    desfazerReivindicacao: banco.desfazerReivindicacao,
    notificar: async () => ({ enviado: true }),
  });
  // A reivindicação permanece: ela é a marcação definitiva.
  assert.ok(banco.marcas.get("lead_1") instanceof Date);
  assert.equal(resumo.lembretesEnviados, 1);
  assert.deepEqual(resumo.lembretesPulados, []);
});

test("cron com erro no envio: lead não é marcado e o motivo aparece no resumo", async () => {
  const banco = criarBancoFalso(["lead_1"]);
  const resumo = await processarFollowUps([leadParado], {
    agora: () => AGORA,
    reivindicar: banco.reivindicar,
    desfazerReivindicacao: banco.desfazerReivindicacao,
    notificar: async () => ({ enviado: false, motivo: "Resend respondeu HTTP 500" }),
  });
  assert.equal(banco.marcas.get("lead_1"), null);
  assert.equal(resumo.lembretesEnviados, 0);
  assert.deepEqual(resumo.lembretesPulados, [{ leadId: "lead_1", motivo: "Resend respondeu HTTP 500" }]);
});

test("cron misto: só o lead efetivamente enviado é marcado", async () => {
  const outro: LeadParadoFollowUp = { ...leadParado, id: "lead_2" };
  const banco = criarBancoFalso(["lead_1", "lead_2"]);
  const resumo = await processarFollowUps([leadParado, outro], {
    agora: () => AGORA,
    reivindicar: banco.reivindicar,
    desfazerReivindicacao: banco.desfazerReivindicacao,
    notificar: async (lead) =>
      lead.id === "lead_1"
        ? { enviado: true }
        : { enviado: false, motivo: "RESEND_API_KEY ou LEADS_NOTIFICATION_EMAIL não configurados" },
  });
  assert.ok(banco.marcas.get("lead_1") instanceof Date);
  assert.equal(banco.marcas.get("lead_2"), null);
  assert.equal(resumo.verificados, 2);
  assert.equal(resumo.lembretesEnviados, 1);
  assert.equal(resumo.lembretesPulados.length, 1);
  assert.equal(resumo.lembretesPulados[0].leadId, "lead_2");
});

test("concorrência: duas execuções simultâneas sobre o mesmo lead enviam uma única notificação", async () => {
  const banco = criarBancoFalso(["lead_1"]);
  let notificacoes = 0;
  const notificar = async (): Promise<ResultadoEnvioFollowUp> => {
    notificacoes++;
    // Pausa de propósito: força a sobreposição das duas execuções. Sem
    // a reivindicação atômica, as duas notificariam o mesmo lead.
    await new Promise((resolve) => setTimeout(resolve, 20));
    return { enviado: true };
  };
  const deps = {
    agora: () => AGORA,
    reivindicar: banco.reivindicar,
    desfazerReivindicacao: banco.desfazerReivindicacao,
    notificar,
  };
  const [a, b] = await Promise.all([
    processarFollowUps([leadParado], deps),
    processarFollowUps([leadParado], deps),
  ]);
  assert.equal(notificacoes, 1);
  assert.equal(a.lembretesEnviados + b.lembretesEnviados, 1);
  const puladosCorrida = [...a.lembretesPulados, ...b.lembretesPulados];
  assert.equal(puladosCorrida.length, 1);
  assert.equal(puladosCorrida[0].leadId, "lead_1");
  assert.match(puladosCorrida[0].motivo, /reivindicado/);
  assert.ok(banco.marcas.get("lead_1") instanceof Date);
});

test("reivindicação perdida: nenhum envio, nenhuma contagem e a marca alheia fica intacta", async () => {
  const banco = criarBancoFalso(["lead_1"]);
  const carimboAlheio = new Date(AGORA - 60000);
  // Outra execução já reivindicou o lead (marca presente no banco):
  banco.marcas.set("lead_1", carimboAlheio);
  let notificacoes = 0;
  const resumo = await processarFollowUps([leadParado], {
    agora: () => AGORA,
    reivindicar: banco.reivindicar,
    desfazerReivindicacao: banco.desfazerReivindicacao,
    notificar: async () => {
      notificacoes++;
      return { enviado: true };
    },
  });
  assert.equal(notificacoes, 0);
  assert.equal(resumo.lembretesEnviados, 0);
  // Quem perdeu a corrida NÃO desfaz a reivindicação alheia:
  assert.equal(banco.marcas.get("lead_1"), carimboAlheio);
});

test("envio falha depois de reivindicar: lead volta a ser elegível e o ciclo seguinte envia", async () => {
  const banco = criarBancoFalso(["lead_1"]);
  let tentativas = 0;
  const depsBase = {
    agora: () => AGORA,
    reivindicar: banco.reivindicar,
    desfazerReivindicacao: banco.desfazerReivindicacao,
  };
  const ciclo1 = await processarFollowUps([leadParado], {
    ...depsBase,
    notificar: async () => {
      tentativas++;
      return { enviado: false, motivo: "Resend respondeu HTTP 500" };
    },
  });
  assert.equal(ciclo1.lembretesEnviados, 0);
  // A reivindicação foi desfeita: elegível de novo.
  assert.equal(banco.marcas.get("lead_1"), null);

  const ciclo2 = await processarFollowUps([leadParado], {
    ...depsBase,
    notificar: async () => {
      tentativas++;
      return { enviado: true };
    },
  });
  assert.equal(ciclo2.lembretesEnviados, 1);
  assert.equal(tentativas, 2);
  assert.ok(banco.marcas.get("lead_1") instanceof Date);
});
