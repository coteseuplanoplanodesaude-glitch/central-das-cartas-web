"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { exigirVerificacaoParaPublicar } from "@/lib/verificacaoCarta";
import type { TipoConsorcio, StatusCarta } from "@/types/carta";

/**
 * Muda o status de publicação de uma carta (RASCUNHO -> PUBLICADA ->
 * EM_NEGOCIACAO -> VENDIDA/REMOVIDA) — mesmo padrão de
 * admin/leads/actions.ts (Server Action + revalidatePath, sem API route
 * separada pra uma ação interna simples).
 *
 * PORTÃO DOCUMENTAL: esta é a ÚNICA transição de statusPublicacao do
 * sistema (criarCarta nasce sempre RASCUNHO; nenhuma rota de API escreve
 * em Carta). A ida para PUBLICADA exige a verificação documental completa
 * junto à administradora — sem ela, a action lança o motivo e nada grava.
 */
export async function atualizarStatusPublicacao(formData: FormData) {
  const id = String(formData.get("id"));
  const novoStatus = String(formData.get("statusPublicacao"));

  if (novoStatus === "PUBLICADA") {
    const carta = await prisma.carta.findUnique({
      where: { id },
      select: {
        verificadoPor: true,
        verificadoEm: true,
        verificacaoEvidencia: true,
        verificacaoReferencia: true,
      },
    });
    if (!carta) throw new Error("Carta não encontrada.");
    exigirVerificacaoParaPublicar(carta, novoStatus);
  }

  await prisma.carta.update({
    where: { id },
    data: { statusPublicacao: novoStatus as never },
  });
  revalidatePath("/admin/cartas");
  revalidatePath("/vitrine");
}

/**
 * Registra (ou atualiza) a verificação documental de uma carta em
 * RASCUNHO: quem confirmou junto à administradora, a referência/protocolo
 * da confirmação e a evidência. A data (verificadoEm) é carimbada pelo
 * servidor — quem e quando ficam gravados nos próprios campos, e é esse
 * registro que destrava a publicação (ver atualizarStatusPublicacao).
 * Só em RASCUNHO: corrigir a verificação de uma carta já publicada exige
 * devolvê-la a Rascunho primeiro (a mudança fica visível no painel).
 */
export async function registrarVerificacaoCarta(formData: FormData) {
  const id = String(formData.get("id"));
  const verificadoPor = String(formData.get("verificadoPor") ?? "").trim();
  const verificacaoEvidencia = String(formData.get("verificacaoEvidencia") ?? "").trim();
  const verificacaoReferencia = String(formData.get("verificacaoReferencia") ?? "").trim();

  if (!verificadoPor || !verificacaoEvidencia || !verificacaoReferencia) {
    throw new Error(
      "Para registrar a verificação, preencha responsável, referência/protocolo e evidência da confirmação junto à administradora."
    );
  }

  const carta = await prisma.carta.findUnique({
    where: { id },
    select: { statusPublicacao: true },
  });
  if (!carta) throw new Error("Carta não encontrada.");
  if (carta.statusPublicacao !== "RASCUNHO") {
    throw new Error(
      "A verificação documental só é registrada em carta em Rascunho — devolva a carta a Rascunho para registrar ou corrigir a verificação."
    );
  }

  await prisma.carta.update({
    where: { id },
    data: {
      verificadoPor,
      verificadoEm: new Date(),
      verificacaoEvidencia,
      verificacaoReferencia,
    },
  });
  revalidatePath("/admin/cartas");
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
