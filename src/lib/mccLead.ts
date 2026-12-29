/**
 * Encaminha o lead do site ao MCC (rota /api/integracoes/leads/site?brand=central-das-cartas),
 * onde entra no CRM com a Simone como responsável. Servidor para servidor: o token
 * Bearer (MCC_SITE_LEAD_INGEST_TOKEN) nunca vai para o navegador.
 *
 * Desligado por padrão: sem MCC_SITE_LEAD_INGEST_URL e MCC_SITE_LEAD_INGEST_TOKEN não envia nada.
 * Falha só é registrada em log; nunca derruba a criação do lead no banco da Central.
 * Só campos da lista permitida do MCC: nome, contato, origem, página e aviso de privacidade.
 * A mensagem livre e os dados da carta ficam no painel da Central (não estão no contrato do MCC).
 */
import { TEXTO_AVISO_PRIVACIDADE } from "./avisoPrivacidade";

export const MARCA_MCC = "central-das-cartas";

export interface LeadParaMcc {
  id: string;
  nome: string;
  email: string;
  telefone: string;
  tipoInteresse: string;
  tipoConsorcio?: string | null;
  score: number;
}

const PAGINA: Record<string, string> = { COMPRAR: "/comprar", VENDER: "/vender", CONSULTORIA: "/contato" };

export function temperaturaDoScore(score: number): "quente" | "morno" | "frio" {
  if (score >= 60) return "quente";
  if (score >= 35) return "morno";
  return "frio";
}

export function payloadMcc(lead: LeadParaMcc) {
  const corta = (v: string, max: number) => v.trim().slice(0, max);
  return {
    brand: MARCA_MCC,
    submissionId: lead.id,
    externalId: `central-site:${lead.id}`,
    nome: corta(lead.nome, 160),
    telefone: corta(lead.telefone, 40),
    email: lead.email.trim().toLowerCase(),
    origem: corta(`Site Central das Cartas · ${lead.tipoInteresse}`, 160),
    paginaOrigem: PAGINA[lead.tipoInteresse] ?? "/",
    ...(lead.tipoConsorcio ? { produtoInteresse: lead.tipoConsorcio } : {}),
    temperatura: temperaturaDoScore(lead.score),
    consentimentoOrigem: TEXTO_AVISO_PRIVACIDADE,
  };
}

export function destinoMcc(env: Record<string, string | undefined> = process.env): { url: string; token: string } | null {
  const base = env.MCC_SITE_LEAD_INGEST_URL?.trim();
  const token = env.MCC_SITE_LEAD_INGEST_TOKEN?.trim();
  if (!base || !token) return null;
  if (!URL.canParse(base)) return null;
  const url = new URL(base);
  if (url.protocol !== "https:") return null;
  url.searchParams.set("brand", MARCA_MCC);
  return { url: url.toString(), token };
}

export async function encaminharLeadMcc(lead: LeadParaMcc, env: Record<string, string | undefined> = process.env, fetcher: typeof fetch = fetch): Promise<"enviado" | "desligado" | "falhou"> {
  const destino = destinoMcc(env);
  if (!destino) return "desligado";
  const payload = payloadMcc(lead);
  const headers: Record<string, string> = { "Content-Type": "application/json", Authorization: `Bearer ${destino.token}` };
  let body = JSON.stringify(payload);
  if (env.VERCEL_ENV === "preview") {
    // A7: só o endpoint da homologação pode receber a credencial de automação do MCC.
    const automation = env.MCC_PREVIEW_AUTOMATION_SECRET?.trim();
    if (!automation || destino.url !== "https://marketing-command-center-git-homolog-diretor-ai-coteseuplano.vercel.app/api/integracoes/leads/site?brand=central-das-cartas") return "desligado";
    if (!/^a7-[a-z0-9-]{1,40}@example[.]com$/.test(payload.email)) return "desligado";
    headers["x-vercel-protection-bypass"] = automation;
    body = JSON.stringify({ ...payload, nome: "Teste Central A7", telefone: undefined });
  }
  try {
    const res = await fetcher(destino.url, {
      method: "POST",
      redirect: "error",
      headers,
      body,
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      console.error(`MCC recusou o lead ${lead.id}: ${res.status}`);
      return "falhou";
    }
    return "enviado";
  } catch (erro) {
    console.error(`Falha ao enviar o lead ${lead.id} ao MCC`, erro instanceof Error ? erro.message : erro);
    return "falhou";
  }
}
