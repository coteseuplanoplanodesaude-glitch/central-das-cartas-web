interface LeadParaNotificacao {
  nome: string;
  telefone: string;
  tipoInteresse: string;
  tipoConsorcio: string | null;
}

/**
 * Envia uma notificação por WhatsApp ao consultor quando um novo lead é
 * criado, via WhatsApp Business Cloud API (Meta) — mesmo padrão do Cote Seu
 * Plano (src/lib/whatsapp.ts).
 *
 * Requer no .env:
 * - WHATSAPP_BUSINESS_TOKEN: token permanente do app na Meta
 * - WHATSAPP_PHONE_NUMBER_ID: ID do número remetente (painel Meta for Developers)
 * - WHATSAPP_NOTIFICATION_NUMBER: número do consultor que recebe o alerta,
 *   formato internacional sem símbolos (ex: 55219XXXXXXXX)
 *
 * Sem essas variáveis, a função só loga e não faz nada — nunca derruba a
 * criação do lead por falha de notificação (mesmo princípio de notifications.ts).
 *
 * Nota: a Cloud API exige que o destinatário tenha iniciado conversa nas
 * últimas 24h OU que a mensagem use um template pré-aprovado pela Meta. Por
 * padrão, este código tenta enviar texto livre — se o consultor nunca deu
 * "oi" para o número comercial, é necessário criar um template aprovado
 * (ex: "novo_lead_alerta") e trocar o payload abaixo por um template message.
 */
export async function notificarNovoLeadWhatsapp(lead: LeadParaNotificacao) {
  const token = process.env.WHATSAPP_BUSINESS_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const destinatario = process.env.WHATSAPP_NOTIFICATION_NUMBER;

  if (!token || !phoneNumberId || !destinatario) {
    console.log(
      "[notificarNovoLeadWhatsapp] WHATSAPP_BUSINESS_TOKEN, WHATSAPP_PHONE_NUMBER_ID ou " +
        "WHATSAPP_NOTIFICATION_NUMBER não configurados — pulando envio."
    );
    return;
  }

  const texto =
    `Novo lead: ${lead.nome}\n` +
    `Telefone: ${lead.telefone}\n` +
    `Interesse: ${lead.tipoInteresse}\n` +
    `Tipo de consórcio: ${lead.tipoConsorcio ?? "não informado"}\n` +
    `Meta: responder em até 15 minutos em horário comercial.`;

  try {
    const res = await fetch(`https://graph.facebook.com/v20.0/${phoneNumberId}/messages`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to: destinatario,
        type: "text",
        text: { body: texto },
      }),
    });

    if (!res.ok) {
      const errorBody = await res.text();
      console.error("[notificarNovoLeadWhatsapp] Falha ao enviar via WhatsApp Cloud API:", errorBody);
    }
  } catch (err) {
    console.error("[notificarNovoLeadWhatsapp] Erro ao chamar a API do WhatsApp:", err);
  }
}
