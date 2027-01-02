import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  processarEntregasMcc,
  type EntregaMccRegistro,
  type LojaEntregasMcc,
} from "@/lib/mccEntrega";
import { notificarFalhaDefinitivaMcc } from "@/lib/notifications";
import type { LeadParaMcc } from "@/lib/mccLead";

/**
 * Processador da fila persistente Central → MCC (ver src/lib/mccEntrega.ts).
 *
 * A cada chamada, pega as entregas PENDENTE vencidas (proximaTentativaEm no
 * passado), tenta o envio pelo cliente MCC existente e registra o desfecho:
 * ENVIADA, reagendada com espera crescente ou FALHA_DEFINITIVA (com alerta
 * por e-mail). É o reenvio automático que substitui a antiga chamada única
 * na criação do lead — falha do MCC não perde mais a entrega.
 *
 * Protegido por CRON_SECRET, mesmo padrão dos demais crons: sem o segredo
 * no cabeçalho de autorização, a rota responde 401 (bloqueada por padrão).
 *
 * Agendamento: vercel.json (a cada 15 min). Sem MCC_SITE_LEAD_INGEST_URL /
 * MCC_SITE_LEAD_INGEST_TOKEN, a fila fica vazia (nada é enfileirado) e esta
 * rota responde zeros — comportamento "desligado" preservado.
 */

const lojaPrisma: LojaEntregasMcc = {
  async pendentesVencidas(agora, limite) {
    const registros = await prisma.mccEntrega.findMany({
      where: { status: "PENDENTE", proximaTentativaEm: { lte: agora } },
      orderBy: { proximaTentativaEm: "asc" },
      take: limite,
    });
    return registros as EntregaMccRegistro[];
  },
  async buscarLead(leadId) {
    const lead = await prisma.lead.findUnique({ where: { id: leadId } });
    if (!lead) return null;
    return {
      id: lead.id,
      nome: lead.nome,
      email: lead.email,
      telefone: lead.telefone,
      tipoInteresse: lead.tipoInteresse,
      tipoConsorcio: lead.tipoConsorcio,
      score: lead.score,
    } satisfies LeadParaMcc;
  },
  async marcarEnviada(id, em) {
    await prisma.mccEntrega.update({
      where: { id },
      data: { status: "ENVIADA", enviadaEm: em, ultimoErro: null },
    });
  },
  async registrarFalha(id, dados) {
    await prisma.mccEntrega.update({
      where: { id },
      data: {
        tentativas: dados.tentativas,
        ultimoErro: dados.ultimoErro,
        ...(dados.definitiva
          ? { status: "FALHA_DEFINITIVA" as const }
          : { proximaTentativaEm: dados.proximaTentativaEm ?? undefined }),
      },
    });
  },
  async reagendarSemQueimarTentativa(id, proximaTentativaEm) {
    await prisma.mccEntrega.update({
      where: { id },
      data: { proximaTentativaEm },
    });
  },
};

export async function GET(request: NextRequest) {
  const cronSecret = process.env.CRON_SECRET;
  const authHeader = request.headers.get("authorization");

  if (!cronSecret || authHeader !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }

  const resultado = await processarEntregasMcc({
    loja: lojaPrisma,
    alertarFalhaDefinitiva: async (entrega, lead) => {
      await notificarFalhaDefinitivaMcc(
        lead ? { ...lead, tipoConsorcio: lead.tipoConsorcio ?? null } : null,
        {
          leadId: entrega.leadId,
          tentativas: entrega.tentativas,
          ultimoErro: entrega.ultimoErro,
        }
      );
    },
  });

  return NextResponse.json(resultado);
}
