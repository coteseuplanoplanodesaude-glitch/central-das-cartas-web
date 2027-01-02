-- Migração aditiva: só acrescenta colunas que podem ficar vazias. Nenhum dado existente muda.
-- Cartas existentes ficam com os quatro campos nulos = não verificadas; a
-- transição para PUBLICADA passa a exigir a verificação documental completa
-- (responsável, data, evidência e referência da confirmação junto à administradora).
ALTER TABLE "Carta" ADD COLUMN "verificadoPor" TEXT;
ALTER TABLE "Carta" ADD COLUMN "verificadoEm" TIMESTAMP(3);
ALTER TABLE "Carta" ADD COLUMN "verificacaoEvidencia" TEXT;
ALTER TABLE "Carta" ADD COLUMN "verificacaoReferencia" TEXT;
