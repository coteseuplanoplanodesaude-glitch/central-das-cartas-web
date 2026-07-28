// Integração com HubSpot (mesmo padrão dos projetos irmãos Recreio
// Solidário e Cote Seu Plano — conta HubSpot compartilhada entre os
// negócios do cliente, cada um distinguível pelo campo "company" e por um
// prefixo em hs_lead_status). Fail-safe: se HUBSPOT_API_KEY não estiver
// configurada, ou a chamada falhar, a sincronização é só logada e ignorada
// — nunca derruba a criação do lead nem o envio de e-mail/WhatsApp, que
// continuam sendo a fonte de verdade em paralelo.
//
// Usa o endpoint de upsert em lote (batch/upsert) com idProperty "email":
// cria o contato se o e-mail for novo, ou atualiza se já existir.
interface LeadParaSincronizar {
  nome: string;
  email: string;
  telefone: string;
  tipoInteresse: string;
  tipoConsorcio?: string | null;
  mensagem?: string | null;
  score?: number;
  origem?: string | null;
}

function dividirNome(nomeCompleto?: string) {
  if (!nomeCompleto) return { firstname: undefined, lastname: undefined };
  const partes = nomeCompleto.trim().split(/\s+/);
  return {
    firstname: partes[0],
    lastname: partes.length > 1 ? partes.slice(1).join(" ") : undefined,
  };
}

export async function sincronizarLeadHubSpot(lead: LeadParaSincronizar): Promise<void> {
  const apiKey = process.env.HUBSPOT_API_KEY;
  if (!apiKey) {
    console.warn("[hubspot] HUBSPOT_API_KEY não configurada — lead não sincronizado com o CRM.");
    return;
  }

  const { firstname, lastname } = dividirNome(lead.nome);
  const detalhes = [
    lead.tipoInteresse,
    lead.tipoConsorcio,
    typeof lead.score === "number" ? `score:${lead.score}` : undefined,
  ]
    .filter(Boolean)
    .join(" | ");

  try {
    const resposta = await fetch("https://api.hubapi.com/crm/v3/objects/contacts/batch/upsert", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        inputs: [
          {
            idProperty: "email",
            id: lead.email,
            properties: {
              email: lead.email,
              firstname,
              lastname,
              phone: lead.telefone,
              company: "Central das Cartas (site)",
              lifecyclestage: "lead",
              hs_lead_status: `central-das-cartas-${lead.origem ?? "site"}`,
              message: detalhes || undefined,
            },
          },
        ],
      }),
    });

    if (!resposta.ok) {
      const texto = await resposta.text().catch(() => "");
      throw new Error(`HubSpot respondeu ${resposta.status}: ${texto}`);
    }
  } catch (erro) {
    // Nunca propaga — sincronização com CRM é conveniência, não deve
    // derrubar a captura do lead.
    console.error("[hubspot] Falha ao sincronizar lead:", erro);
  }
}
