import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { notificarLeadSemResposta } from "@/lib/notifications";
import { FILTRO_LEADS_NAO_SINTETICOS } from "@/lib/leadSintetico";

/**
 * Follow-up automático (mesmo padrão do Cote Seu Plano).
 *
 * Verifica leads com status NOVO parados há mais de LIMITE_MINUTOS sem
 * lembrete ainda enviado (followUpEnviadoEm null), manda um e-mail de
 * alerta pro consultor, e marca followUpEnviadoEm pra não repetir.
 *
 * Lead sintético (origem começando com "teste-", convenção de
 * src/lib/leadSintetico.ts) fica fora da seleção: ensaio não gera
 * notificação real.
 *
 * Protegido por CRON_SECRET: sem essa variável no .env, a rota fica
 * bloqueada por padrão (mesmo princípio fail-closed do middleware.ts) —
 * senão qualquer pessoa poderia bater nesse endpoint e disparar e-mail.
 *
 * Configuração pendente (fora do alcance deste ambiente sandbox):
 * 1. Definir CRON_SECRET no .env (uma string aleatória qualquer).
 * 2. No Vercel, configurar o Cron Job (vercel.json) e confirmar se a
 *    frequência escolhida está dentro do que o plano (Hobby/Pro) permite.
 */
const LIMITE_MINUTOS = 30;

export async function GET(request: NextRequest) {
  const cronSecret = process.env.CRON_SECRET;
  const authHeader = request.headers.get("authorization");

  if (!cronSecret || authHeader !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }

  const limite = new Date(Date.now() - LIMITE_MINUTOS * 60 * 1000);

  const leadsParados = await prisma.lead.findMany({
    where: {
      status: "NOVO",
      followUpEnviadoEm: null,
      criadoEm: { lt: limite },
      // Só leads reais: sintético (origem "teste-…") não entra no follow-up.
      ...FILTRO_LEADS_NAO_SINTETICOS,
    },
  });

  let enviados = 0;
  for (const lead of leadsParados) {
    const minutosParado = Math.round((Date.now() - lead.criadoEm.getTime()) / 60000);

    // Sequencial de propósito (não Promise.all): evita estourar rate limit
    // do Resend se um dia houver muitos leads parados de uma vez.
    await notificarLeadSemResposta({ ...lead, minutosParado });
    await prisma.lead.update({
      where: { id: lead.id },
      data: { followUpEnviadoEm: new Date() },
    });
    enviados++;
  }

  return NextResponse.json({ verificados: leadsParados.length, lembretesEnviados: enviados });
}
