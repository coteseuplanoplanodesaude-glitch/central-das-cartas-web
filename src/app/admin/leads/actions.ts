"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { notificarNegociacaoIniciada } from "@/lib/notifications";
import { alternarSinteticoLead } from "@/lib/leadSintetico";

export async function atualizarStatus(formData: FormData) {
  const id = String(formData.get("id"));
  const novoStatus = String(formData.get("status"));

  const leadAtual = await prisma.lead.findUnique({ where: { id } });
  if (!leadAtual) return;

  await prisma.lead.update({ where: { id }, data: { status: novoStatus as never } });
  revalidatePath("/admin/leads");

  // E-mail ao cliente só na transição para EM_NEGOCIACAO (não reenvia se o
  // consultor mexer no status de novo depois, ex.: EM_NEGOCIACAO -> FECHADO -> EM_NEGOCIACAO).
  if (novoStatus === "EM_NEGOCIACAO" && leadAtual.status !== "EM_NEGOCIACAO") {
    notificarNegociacaoIniciada({
      nome: leadAtual.nome,
      telefone: leadAtual.telefone,
      email: leadAtual.email,
      tipoInteresse: leadAtual.tipoInteresse,
      tipoConsorcio: leadAtual.tipoConsorcio,
    });
  }
}

// Controle autorizado de lead sintético: marca/desmarca a flag PERSISTENTE
// `sintetico` de um lead (a página /admin/leads exige login — middleware).
// É essa flag que isola o lead do follow-up e das métricas, não a origem.
export async function alternarSintetico(formData: FormData) {
  const id = String(formData.get("id"));
  await alternarSinteticoLead(id, {
    buscar: (leadId) =>
      prisma.lead.findUnique({
        where: { id: leadId },
        select: { id: true, sintetico: true },
      }),
    atualizar: (leadId, sintetico) =>
      prisma.lead.update({ where: { id: leadId }, data: { sintetico } }),
  });
  revalidatePath("/admin/leads");
}
