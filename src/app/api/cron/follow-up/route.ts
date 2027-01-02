import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { notificarLeadSemResposta } from "@/lib/notifications";
import { processarFollowUps } from "@/lib/followUp";

/**
 * Follow-up automático (mesmo padrão do Cote Seu Plano).
 *
 * Verifica leads com status NOVO parados há mais de LIMITE_MINUTOS sem
 * lembrete ainda enviado (followUpEnviadoEm null), manda um e-mail de
 * alerta pro consultor, e marca followUpEnviadoEm pra não repetir.
 *
 * A marcação só acontece quando o envio foi efetivamente realizado
 * (ver processarFollowUps em src/lib/followUp.ts): se a notificação é
 * pulada por falta de configuração do Resend ou falha no envio, o lead
 * NÃO é marcado — segue elegível ao próximo ciclo — e a resposta
 * distingue lembretesEnviados de lembretesPulados (com o motivo).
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
    },
  });

  const resumo = await processarFollowUps(leadsParados, {
    notificar: notificarLeadSemResposta,
    marcarEnviado: async (leadId) => {
      await prisma.lead.update({
        where: { id: leadId },
        data: { followUpEnviadoEm: new Date() },
      });
    },
  });

  return NextResponse.json(resumo);
}
