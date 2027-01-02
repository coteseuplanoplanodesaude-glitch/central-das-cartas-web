import { WHATSAPP_NUMERO, temWhatsApp } from "./config";
import { ACAO_TIPO_INTERESSE, type TipoInteresse } from "@/types/lead";

interface LeadParaNotificacao {
  nome: string;
  telefone: string;
  email: string;
  tipoInteresse: string;
  tipoConsorcio: string | null;
}

/** Fallback "encontrar uma carta" para string fora do union (não deveria
 * acontecer — a validação em api/leads/route.ts já barra isso antes de
 * chegar aqui — mas mantém a função segura mesmo se o dado vier de outro
 * lugar no futuro, ex.: importação manual no banco). */
function acaoDoTipoInteresse(tipoInteresse: string): string {
  return ACAO_TIPO_INTERESSE[tipoInteresse as TipoInteresse] ?? "falar com um consultor";
}

// E-mail remetente: usa o domínio próprio assim que estiver verificado no
// Resend (DKIM/SPF no DNS, mesmo processo já feito no Cote Seu Plano). Até
// lá, RESEND_API_KEY provavelmente só vai aceitar o remetente de teste
// onboarding@resend.dev — ajustar quando o domínio for verificado.
const EMAIL_REMETENTE = "Central das Cartas <leads@centraldascartas.com>";

function linhaWhatsapp(): string {
  return temWhatsApp()
    ? `<p>Se preferir, você também pode falar direto pelo WhatsApp: <a href="https://wa.me/${WHATSAPP_NUMERO}">wa.me/${WHATSAPP_NUMERO}</a>.</p>`
    : "";
}

/**
 * Envia um e-mail de notificação via Resend quando um novo lead é criado.
 * Requer RESEND_API_KEY no .env.
 *
 * Falha de e-mail nunca deve derrubar a criação do lead — por isso os erros
 * aqui são só logados, nunca lançados (throw) para quem chamou.
 */
export async function notificarNovoLead(lead: LeadParaNotificacao) {
  const apiKey = process.env.RESEND_API_KEY;
  const destinatario = process.env.LEADS_NOTIFICATION_EMAIL;

  if (!apiKey || !destinatario) {
    console.log(
      "[notificarNovoLead] RESEND_API_KEY ou LEADS_NOTIFICATION_EMAIL não configurados — pulando envio de e-mail."
    );
    return;
  }

  const html = `
    <h2>Novo lead recebido — Central das Cartas</h2>
    <p><strong>Nome:</strong> ${lead.nome}</p>
    <p><strong>Telefone:</strong> ${lead.telefone}</p>
    <p><strong>E-mail:</strong> ${lead.email}</p>
    <p><strong>Interesse:</strong> ${lead.tipoInteresse}</p>
    <p><strong>Tipo de consórcio:</strong> ${lead.tipoConsorcio ?? "não informado"}</p>
    <p>Meta da Fase 1: responder em até 15 minutos em horário comercial.</p>
  `;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: EMAIL_REMETENTE,
        to: [destinatario],
        subject: `Novo lead: ${lead.nome} (${lead.tipoInteresse})`,
        html,
      }),
    });

    if (!res.ok) {
      const errorBody = await res.text();
      console.error("[notificarNovoLead] Falha ao enviar e-mail via Resend:", errorBody);
    }
  } catch (err) {
    console.error("[notificarNovoLead] Erro ao chamar a API do Resend:", err);
  }
}

/**
 * Primeiro passo de funil automático voltado ao CLIENTE (mesmo padrão do
 * Cote Seu Plano): confirmação de recebimento assim que o lead envia o
 * formulário de comprar/vender. Reduz ansiedade de espera e reforça a
 * expectativa correta, sem prometer nada que a equipe não vá cumprir.
 */
export async function confirmarRecebimentoLead(lead: LeadParaNotificacao) {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    console.log(
      "[confirmarRecebimentoLead] RESEND_API_KEY não configurado — pulando envio ao lead."
    );
    return;
  }

  const acao = acaoDoTipoInteresse(lead.tipoInteresse);

  const html = `
    <h2>Recebemos sua solicitação — Central das Cartas</h2>
    <p>Olá, ${lead.nome}!</p>
    <p>Recebemos seu pedido para ${acao} de consórcio e um consultor vai entrar em
    contato em breve, normalmente em até 15 minutos durante o horário comercial.</p>
    ${linhaWhatsapp()}
    <p>Central das Cartas — marketplace de cartas de consórcio.</p>
  `;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: EMAIL_REMETENTE,
        to: [lead.email],
        subject: "Recebemos sua solicitação",
        html,
      }),
    });

    if (!res.ok) {
      const errorBody = await res.text();
      console.error("[confirmarRecebimentoLead] Falha ao enviar e-mail ao lead:", errorBody);
    }
  } catch (err) {
    console.error("[confirmarRecebimentoLead] Erro ao chamar a API do Resend:", err);
  }
}

/**
 * Segundo passo de funil automático voltado ao CLIENTE: quando o consultor
 * move o lead para EM_NEGOCIACAO no admin, o cliente recebe um e-mail
 * avisando que a negociação está avançando.
 */
export async function notificarNegociacaoIniciada(lead: LeadParaNotificacao) {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    console.log(
      "[notificarNegociacaoIniciada] RESEND_API_KEY não configurado — pulando envio ao lead."
    );
    return;
  }

  const html = `
    <h2>Sua negociação está em andamento — Central das Cartas</h2>
    <p>Olá, ${lead.nome}!</p>
    <p>Boas notícias: seu consultor já está conduzindo sua solicitação para
    ${acaoDoTipoInteresse(lead.tipoInteresse)} e vai te enviar os próximos passos em
    breve.</p>
    ${linhaWhatsapp()}
    <p>Central das Cartas — marketplace de cartas de consórcio.</p>
  `;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: EMAIL_REMETENTE,
        to: [lead.email],
        subject: "Sua negociação está em andamento",
        html,
      }),
    });

    if (!res.ok) {
      const errorBody = await res.text();
      console.error("[notificarNegociacaoIniciada] Falha ao enviar e-mail ao lead:", errorBody);
    }
  } catch (err) {
    console.error("[notificarNegociacaoIniciada] Erro ao chamar a API do Resend:", err);
  }
}

/**
 * Follow-up automático: e-mail de alerta quando um lead fica parado em
 * status NOVO por tempo demais sem o consultor mudar o status (ver
 * src/app/api/cron/follow-up/route.ts). Dispara uma vez só por lead.
 */
export async function notificarLeadSemResposta(
  lead: LeadParaNotificacao & { minutosParado: number }
) {
  const apiKey = process.env.RESEND_API_KEY;
  const destinatario = process.env.LEADS_NOTIFICATION_EMAIL;

  if (!apiKey || !destinatario) {
    console.log(
      "[notificarLeadSemResposta] RESEND_API_KEY ou LEADS_NOTIFICATION_EMAIL não configurados — pulando envio."
    );
    return;
  }

  const html = `
    <h2>⚠️ Lead sem resposta — Central das Cartas</h2>
    <p>Este lead está há <strong>${lead.minutosParado} minutos</strong> sem mudança de status.</p>
    <p><strong>Nome:</strong> ${lead.nome}</p>
    <p><strong>Telefone:</strong> ${lead.telefone}</p>
    <p><strong>E-mail:</strong> ${lead.email}</p>
    <p><strong>Interesse:</strong> ${lead.tipoInteresse}</p>
    <p>Responder rápido aumenta a chance de fechar — dá uma olhada no painel /admin/leads.</p>
  `;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: EMAIL_REMETENTE,
        to: [destinatario],
        subject: `⚠️ Lead sem resposta: ${lead.nome}`,
        html,
      }),
    });

    if (!res.ok) {
      const errorBody = await res.text();
      console.error("[notificarLeadSemResposta] Falha ao enviar e-mail via Resend:", errorBody);
    }
  } catch (err) {
    console.error("[notificarLeadSemResposta] Erro ao chamar a API do Resend:", err);
  }
}

/**
 * Alerta de falha definitiva da fila Central → MCC (ver src/lib/mccEntrega.ts):
 * a entrega esgotou as tentativas e o lead NÃO chegou ao CRM do MCC. Sem
 * este alerta, a perda seria silenciosa — o lead existe na Central, mas a
 * Simone nunca o veria no MCC.
 *
 * Mesmo canal das demais notificações (Resend → LEADS_NOTIFICATION_EMAIL).
 * Retorna true só quando o e-mail foi efetivamente aceito pelo Resend;
 * sem configuração, retorna false e a falha continua consultável no painel
 * /admin/leads (seção de falhas definitivas). Nunca lança erro.
 */
export async function notificarFalhaDefinitivaMcc(
  lead: LeadParaNotificacao | null,
  detalhe: { leadId: string; tentativas: number; ultimoErro: string | null },
  fetcher: typeof fetch = fetch
): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const destinatario = process.env.LEADS_NOTIFICATION_EMAIL;

  if (!apiKey || !destinatario) {
    console.log(
      "[notificarFalhaDefinitivaMcc] RESEND_API_KEY ou LEADS_NOTIFICATION_EMAIL não configurados — pulando envio (falha segue visível no /admin/leads)."
    );
    return false;
  }

  const html = `
    <h2>⛔ Entrega ao MCC falhou de vez — Central das Cartas</h2>
    <p>A fila de integração tentou <strong>${detalhe.tentativas} vezes</strong> e desistiu:
    este lead <strong>não</strong> entrou no CRM do MCC.</p>
    ${lead ? `<p><strong>Nome:</strong> ${lead.nome}</p>
    <p><strong>Telefone:</strong> ${lead.telefone}</p>
    <p><strong>E-mail:</strong> ${lead.email}</p>
    <p><strong>Interesse:</strong> ${lead.tipoInteresse}</p>` : `<p><strong>Lead:</strong> ${detalhe.leadId} (registro não encontrado na Central)</p>`}
    <p><strong>Último erro:</strong> ${detalhe.ultimoErro ?? "não registrado"}</p>
    <p>O lead continua salvo na Central — confira a seção de falhas definitivas em /admin/leads e, se precisar, cadastre o contato manualmente no MCC.</p>
  `;

  try {
    const res = await fetcher("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: EMAIL_REMETENTE,
        to: [destinatario],
        subject: `⛔ Falha definitiva na entrega ao MCC: ${lead?.nome ?? detalhe.leadId}`,
        html,
      }),
    });

    if (!res.ok) {
      const errorBody = await res.text();
      console.error("[notificarFalhaDefinitivaMcc] Falha ao enviar e-mail via Resend:", errorBody);
      return false;
    }
    return true;
  } catch (err) {
    console.error("[notificarFalhaDefinitivaMcc] Erro ao chamar a API do Resend:", err);
    return false;
  }
}
