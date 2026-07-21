"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { notificarNegociacaoIniciada } from "@/lib/notifications";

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
