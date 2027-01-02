-- Migração aditiva: identificação persistente de lead sintético (teste/homologação).
-- Só acrescenta a coluna com default false — nenhum lead existente muda de
-- comportamento; a marcação nasce na criação (sinal da origem "teste-...") ou
-- pela ação manual do admin.
ALTER TABLE "Lead" ADD COLUMN "sintetico" BOOLEAN NOT NULL DEFAULT false;
