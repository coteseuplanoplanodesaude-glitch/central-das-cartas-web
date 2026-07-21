import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/**
 * Retenção de dado (LGPD) — mesmo padrão do Cote Seu Plano. Decisão de
 * referência: 24 meses sem contato para lead que nunca virou cliente.
 *
 * Regra: apaga (não anonimiza) lead com status diferente de FECHADO e sem
 * atualização (atualizadoEm) há mais de LIMITE_MESES. Lead FECHADO (virou
 * negociação concluída) nunca é apagado por esta rotina.
 *
 * Protegido por CRON_SECRET, mesmo padrão fail-closed do follow-up.
 *
 * Nota: isto é uma decisão de negócio de referência, não é parecer
 * jurídico. Se a Central das Cartas tiver política formal de retenção de
 * dado revisada por jurídico, ajustar LIMITE_MESES conforme essa política.
 */
const LIMITE_MESES = 24;

export async function GET(request: NextRequest) {
  const cronSecret = process.env.CRON_SECRET;
  const authHeader = request.headers.get("authorization");

  if (!cronSecret || authHeader !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }

  const limite = new Date();
  limite.setMonth(limite.getMonth() - LIMITE_MESES);

  const resultado = await prisma.lead.deleteMany({
    where: {
      status: { not: "FECHADO" },
      atualizadoEm: { lt: limite },
    },
  });

  return NextResponse.json({ leadsRemovidos: resultado.count, limiteMeses: LIMITE_MESES });
}
