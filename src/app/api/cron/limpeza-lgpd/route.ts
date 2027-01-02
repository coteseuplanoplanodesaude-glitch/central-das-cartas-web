import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { executarLimpezaLgpd } from "@/lib/limpezaLgpd";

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
 * Modo de simulação: com CENTRAL_LGPD_DRY_RUN=true, a rota executa toda
 * a seleção e devolve o relatório do que seria excluído (marcado com
 * `simulacao: true`), sem excluir nada — o CRON_SECRET continua
 * obrigatório nesse modo. A regra e o relatório vivem em
 * src/lib/limpezaLgpd.ts.
 *
 * Nota: isto é uma decisão de negócio de referência, não é parecer
 * jurídico. Se a Central das Cartas tiver política formal de retenção de
 * dado revisada por jurídico, ajustar LIMITE_MESES conforme essa política.
 */
export async function GET(request: NextRequest) {
  const cronSecret = process.env.CRON_SECRET;
  const authHeader = request.headers.get("authorization");

  if (!cronSecret || authHeader !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }

  const resultado = await executarLimpezaLgpd(
    {
      buscarVencidos: (where) =>
        prisma.lead.findMany({ where, select: { status: true, atualizadoEm: true } }),
      excluirVencidos: (where) => prisma.lead.deleteMany({ where }),
    },
    process.env
  );

  if (resultado.simulacao) {
    return NextResponse.json(resultado);
  }

  return NextResponse.json({ leadsRemovidos: resultado.leadsRemovidos, limiteMeses: resultado.limiteMeses });
}
