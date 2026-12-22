import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { notificarNovoLead, confirmarRecebimentoLead } from "@/lib/notifications";
import { notificarNovoLeadWhatsapp } from "@/lib/whatsapp";
import { sincronizarLeadHubSpot } from "@/lib/hubspot";
import { encaminharLeadMcc } from "@/lib/mccLead";
import { calcularLeadScore } from "@/lib/leadScoring";
import { checarRateLimitLead } from "@/lib/rateLimit";
import type { NovoLeadInput } from "@/types/lead";

const TIPOS_INTERESSE_VALIDOS = [
  "COMPRAR",
  "VENDER",
  "FORMAR_CONSORCIO",
  "ENTRAR_GRUPO",
  "CONSULTORIA",
];
const TIPOS_CONSORCIO_VALIDOS = ["IMOVEL", "VEICULO", "MOTO", "SERVICOS"];
// Validação simples, não é RFC 5322 completo — só filtra lixo óbvio
// ("teste", "asdf@asdf") antes de gastar cota de e-mail/WhatsApp com o lead.
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  // Rate limiting por IP (mesmo padrão do Cote Seu Plano): Upstash Redis.
  // Sem env vars configuradas, fica desativado (não bloqueia).
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "desconhecido";
  const { permitido } = await checarRateLimitLead(ip);
  if (!permitido) {
    return NextResponse.json(
      { error: "Muitas solicitações. Tente novamente em alguns minutos." },
      { status: 429 }
    );
  }

  const body = (await request.json()) as NovoLeadInput;

  // Honeypot: campo invisível que só bot preenche. Responde 201 "de mentira"
  // (sem criar lead nem disparar notificação) para não ensinar o bot a
  // adaptar o ataque — do ponto de vista dele, o envio "funcionou".
  if (body.website) {
    return NextResponse.json({ id: "ok" }, { status: 201 });
  }

  if (!body.nome || !body.email || !body.telefone || !body.tipoInteresse) {
    return NextResponse.json(
      { error: "Campos obrigatórios: nome, email, telefone, tipoInteresse." },
      { status: 400 }
    );
  }

  if (!TIPOS_INTERESSE_VALIDOS.includes(body.tipoInteresse)) {
    return NextResponse.json({ error: "tipoInteresse inválido." }, { status: 400 });
  }

  if (body.tipoConsorcio && !TIPOS_CONSORCIO_VALIDOS.includes(body.tipoConsorcio)) {
    return NextResponse.json({ error: "tipoConsorcio inválido." }, { status: 400 });
  }

  if (!EMAIL_REGEX.test(body.email)) {
    return NextResponse.json({ error: "E-mail inválido." }, { status: 400 });
  }

  const score = calcularLeadScore({
    tipoInteresse: body.tipoInteresse,
    tipoConsorcio: body.tipoConsorcio,
    telefone: body.telefone,
    email: body.email,
    mensagem: body.mensagem,
  });

  const lead = await prisma.lead.create({
    data: {
      nome: body.nome,
      email: body.email,
      telefone: body.telefone,
      tipoInteresse: body.tipoInteresse,
      tipoConsorcio: body.tipoConsorcio,
      cartaId: body.cartaId,
      mensagem: body.mensagem,
      origem: body.origem ?? "site",
      score,
    },
  });

  // CORREÇÃO (28/07/2026): este bloco era fire-and-forget (sem await) até
  // aqui — exatamente o bug já diagnosticado e corrigido no projeto irmão
  // Cote Seu Plano (ver api/leads/route.ts de lá): em ambiente serverless
  // (Vercel), a função é congelada logo depois da resposta ser enviada, e
  // chamadas de rede sem await ficam sujeitas a serem cortadas antes de
  // terminar — o que fazia o e-mail de "Novo lead" quase nunca chegar,
  // mesmo com RESEND_API_KEY configurada. Falhas continuam só logadas,
  // nunca derrubam a criação do lead (ver notifications.ts e whatsapp.ts);
  // Promise.all é só para rodar as 4 em paralelo, não para propagar erro.
  await Promise.all([
    notificarNovoLead(lead),
    notificarNovoLeadWhatsapp(lead),
    confirmarRecebimentoLead(lead),
    sincronizarLeadHubSpot(lead),
    encaminharLeadMcc(lead),
  ]);

  return NextResponse.json({ id: lead.id }, { status: 201 });
}

export async function GET() {
  const leads = await prisma.lead.findMany({
    orderBy: [{ score: "desc" }, { criadoEm: "desc" }],
    take: 50,
  });
  return NextResponse.json(leads);
}
