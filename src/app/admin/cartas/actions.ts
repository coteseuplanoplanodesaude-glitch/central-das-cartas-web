"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { garantirDescricaoPublicavel } from "@/lib/dadosPessoaisTextoLivre";
import type { TipoConsorcio, StatusCarta } from "@/types/carta";

/**
 * Muda o status de publicação de uma carta (RASCUNHO -> PUBLICADA ->
 * EM_NEGOCIACAO -> VENDIDA/REMOVIDA) — mesmo padrão de
 * admin/leads/actions.ts (Server Action + revalidatePath, sem API route
 * separada pra uma ação interna simples).
 */
export async function atualizarStatusPublicacao(formData: FormData) {
  const id = String(formData.get("id"));
  const novoStatus = String(formData.get("statusPublicacao"));

  // Guarda de privacidade (LGPD): a descricao é texto livre exibido
  // publicamente na vitrine. Carta cuja descrição contenha telefone,
  // CPF ou e-mail do vendedor não entra (nem volta) para PUBLICADA —
  // a recusa lança o motivo e o status não muda. Como criarCarta sempre
  // nasce RASCUNHO, esta transição é o único caminho para o ar.
  if (novoStatus === "PUBLICADA") {
    const carta = await prisma.carta.findUnique({
      where: { id },
      select: { descricao: true },
    });
    garantirDescricaoPublicavel(carta?.descricao);
  }

  await prisma.carta.update({
    where: { id },
    data: { statusPublicacao: novoStatus as never },
  });
  revalidatePath("/admin/cartas");
  revalidatePath("/vitrine");
}

/**
 * Cadastro manual de uma carta pelo admin (Modelo A: consultor confere os
 * dados do vendedor antes de publicar — por isso nasce como RASCUNHO, nunca
 * PUBLICADA direto). Números chegam como string do formulário; convertidos
 * aqui antes de gravar.
 */
export async function criarCarta(formData: FormData) {
  const tipo = String(formData.get("tipo")) as TipoConsorcio;
  const administradora = String(formData.get("administradora") ?? "").trim();
  const valorCredito = Number(formData.get("valorCredito"));
  const valorCarta = Number(formData.get("valorCarta"));
  const parcelasRestantesRaw = String(formData.get("parcelasRestantes") ?? "").trim();
  const status = String(formData.get("status")) as StatusCarta;
  const cidade = String(formData.get("cidade") ?? "").trim();
  const estado = String(formData.get("estado") ?? "").trim();
  const descricao = String(formData.get("descricao") ?? "").trim();
  const vendedorNome = String(formData.get("vendedorNome") ?? "").trim();
  const vendedorEmail = String(formData.get("vendedorEmail") ?? "").trim();
  const vendedorTelefone = String(formData.get("vendedorTelefone") ?? "").trim();

  if (
    !tipo ||
    !administradora ||
    !status ||
    !cidade ||
    !estado ||
    !vendedorNome ||
    !vendedorEmail ||
    !vendedorTelefone ||
    Number.isNaN(valorCredito) ||
    Number.isNaN(valorCarta)
  ) {
    throw new Error("Preencha todos os campos obrigatórios.");
  }

  await prisma.carta.create({
    data: {
      tipo: tipo as never,
      administradora,
      valorCredito,
      valorCarta,
      parcelasRestantes: parcelasRestantesRaw ? Number(parcelasRestantesRaw) : null,
      status: status as never,
      cidade,
      estado,
      descricao: descricao || null,
      vendedorNome,
      vendedorEmail,
      vendedorTelefone,
      // Sempre nasce RASCUNHO: um consultor confere os dados antes de
      // publicar na vitrine (curadoria, não autopublicação).
      statusPublicacao: "RASCUNHO",
    },
  });

  revalidatePath("/admin/cartas");
  redirect("/admin/cartas");
}
