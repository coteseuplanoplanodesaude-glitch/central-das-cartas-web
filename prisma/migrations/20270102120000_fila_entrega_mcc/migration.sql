-- Migração aditiva: cria a fila persistente (outbox) da integração
-- Central → MCC. Nenhuma tabela existente muda; sem a fila, o comportamento
-- anterior (chamada única na criação) é substituído pelo enfileiramento.
-- CreateEnum
CREATE TYPE "StatusMccEntrega" AS ENUM ('PENDENTE', 'ENVIADA', 'FALHA_DEFINITIVA');

-- CreateTable
CREATE TABLE "MccEntrega" (
    "id" TEXT NOT NULL,
    "leadId" TEXT NOT NULL,
    "status" "StatusMccEntrega" NOT NULL DEFAULT 'PENDENTE',
    "tentativas" INTEGER NOT NULL DEFAULT 0,
    "proximaTentativaEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "ultimoErro" TEXT,
    "enviadaEm" TIMESTAMP(3),
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "atualizadoEm" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "MccEntrega_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "MccEntrega_leadId_key" ON "MccEntrega"("leadId");

-- CreateIndex
CREATE INDEX "MccEntrega_status_proximaTentativaEm_idx" ON "MccEntrega"("status", "proximaTentativaEm");

-- AddForeignKey
ALTER TABLE "MccEntrega" ADD CONSTRAINT "MccEntrega_leadId_fkey" FOREIGN KEY ("leadId") REFERENCES "Lead"("id") ON DELETE CASCADE ON UPDATE CASCADE;
