-- CreateEnum
CREATE TYPE "TipoConsorcio" AS ENUM ('IMOVEL', 'VEICULO', 'MOTO', 'SERVICOS');

-- CreateEnum
CREATE TYPE "StatusCarta" AS ENUM ('NAO_CONTEMPLADA', 'CONTEMPLADA');

-- CreateEnum
CREATE TYPE "StatusPublicacao" AS ENUM ('RASCUNHO', 'PUBLICADA', 'EM_NEGOCIACAO', 'VENDIDA', 'REMOVIDA');

-- CreateEnum
CREATE TYPE "StatusLead" AS ENUM ('NOVO', 'CONTATADO', 'EM_NEGOCIACAO', 'FECHADO', 'PERDIDO');

-- CreateTable
CREATE TABLE "Consultor" (
    "id" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "telefone" TEXT,
    "ativo" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Consultor_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Carta" (
    "id" TEXT NOT NULL,
    "tipo" "TipoConsorcio" NOT NULL,
    "administradora" TEXT NOT NULL,
    "valorCredito" DECIMAL(12,2) NOT NULL,
    "valorCarta" DECIMAL(12,2) NOT NULL,
    "parcelasRestantes" INTEGER,
    "status" "StatusCarta" NOT NULL,
    "cidade" TEXT NOT NULL,
    "estado" TEXT NOT NULL,
    "descricao" TEXT,
    "statusPublicacao" "StatusPublicacao" NOT NULL DEFAULT 'RASCUNHO',
    "vendedorNome" TEXT NOT NULL,
    "vendedorEmail" TEXT NOT NULL,
    "vendedorTelefone" TEXT NOT NULL,
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "atualizadoEm" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Carta_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Lead" (
    "id" TEXT NOT NULL,
    "cartaId" TEXT,
    "tipoInteresse" TEXT NOT NULL,
    "tipoConsorcio" "TipoConsorcio",
    "nome" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "telefone" TEXT NOT NULL,
    "mensagem" TEXT,
    "origem" TEXT,
    "status" "StatusLead" NOT NULL DEFAULT 'NOVO',
    "score" INTEGER NOT NULL DEFAULT 0,
    "followUpEnviadoEm" TIMESTAMP(3),
    "consultorId" TEXT,
    "website" TEXT,
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "atualizadoEm" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Lead_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Consultor_email_key" ON "Consultor"("email");

-- CreateIndex
CREATE INDEX "Carta_tipo_status_statusPublicacao_idx" ON "Carta"("tipo", "status", "statusPublicacao");

-- CreateIndex
CREATE INDEX "Carta_cidade_estado_idx" ON "Carta"("cidade", "estado");

-- CreateIndex
CREATE INDEX "Lead_status_idx" ON "Lead"("status");

-- CreateIndex
CREATE INDEX "Lead_tipoInteresse_idx" ON "Lead"("tipoInteresse");

-- CreateIndex
CREATE INDEX "Lead_score_idx" ON "Lead"("score");

-- AddForeignKey
ALTER TABLE "Lead" ADD CONSTRAINT "Lead_cartaId_fkey" FOREIGN KEY ("cartaId") REFERENCES "Carta"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Lead" ADD CONSTRAINT "Lead_consultorId_fkey" FOREIGN KEY ("consultorId") REFERENCES "Consultor"("id") ON DELETE SET NULL ON UPDATE CASCADE;
