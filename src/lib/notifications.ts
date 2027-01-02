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

/** Resultado do follow-up: quem chamou precisa saber se o alerta saiu de
 * verdade. `enviado: false` NÃO é erro lançado — é o retorno normal quando o
 * envio foi pulado ou falhou, sempre com o motivo, pra rota decidir (não
 * marcar o lead como lembrado e deixá-lo elegível ao próximo ciclo). */
export type ResultadoEnvioFollowUp =
  | { enviado: true }
  | { enviado: false; motivo: string };

/**
 * Follow-up automático: e-mail de alerta quando um lead fica parado em
 * status NOVO por tempo demais sem o consultor mudar o status (ver
 * src/app/api/cron/follow-up/route.ts). Dispara uma vez só por lead.
 *
 * Devolve o ResultadoEnvioFollowUp: marcar followUpEnviadoEm sem o e-mail
 * ter saído marcaria o lead como lembrado sem ninguém ter sido alertado —
 * e ele nunca seria alertado de novo.
 */
export async function notificarLeadSemResposta(
  lead: LeadParaNotificacao & { minutosParado: number }
): Promise<ResultadoEnvioFollowUp> {
  const apiKey = process.env.RESEND_API_KEY;
  const destinatario = process.env.LEADS_NOTIFICATION_EMAIL;

  if (!apiKey || !destinatario) {
    console.log(
      "[notificarLeadSemResposta] RESEND_API_KEY ou LEADS_NOTIFICATION_EMAIL não configurados — pulando envio."
    );
    return {
      enviado: false,
      motivo: "RESEND_API_KEY ou LEADS_NOTIFICATION_EMAIL não configurados",
    };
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
      return { enviado: false, motivo: `Resend respondeu HTTP ${res.status}` };
    }

    return { enviado: true };
  } catch (err) {
    console.error("[notificarLeadSemResposta] Erro ao chamar a API do Resend:", err);
    return { enviado: false, motivo: "erro ao chamar a API do Resend" };
  }
}
