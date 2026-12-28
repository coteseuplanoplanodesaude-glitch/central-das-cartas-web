-- Migração aditiva: só acrescenta colunas que podem ficar vazias. Nenhum dado existente muda.
ALTER TABLE "Lead" ADD COLUMN "consentimentoEm" TIMESTAMP(3);
ALTER TABLE "Lead" ADD COLUMN "consentimentoVersao" TEXT;
