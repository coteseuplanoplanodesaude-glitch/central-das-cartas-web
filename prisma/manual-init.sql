-- Fallback manual — cole direto no editor SQL do Neon se o Prisma CLI não
-- rodar no seu terminal local (mesmo padrão já usado no Cote Seu Plano).
-- Espelha exatamente prisma/schema.prisma — Fase 1 (Modelo A: só vitrine
-- e captura de lead, sem assinatura eletrônica/documento sensível).
-- Atualizado em 21/07/2026 para incluir Consultor, score, followUpEnviadoEm
-- e tipoConsorcio em Lead (faltavam na versão anterior deste arquivo).

DO $$ BEGIN
  CREATE TYPE "TipoConsorcio" AS ENUM ('IMOVEL', 'VEICULO', 'MOTO', 'SERVICOS');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE "StatusCarta" AS ENUM ('NAO_CONTEMPLADA', 'CONTEMPLADA');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE "StatusPublicacao" AS ENUM ('RASCUNHO', 'PUBLICADA', 'EM_NEGOCIACAO', 'VENDIDA', 'REMOVIDA');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE "StatusLead" AS ENUM ('NOVO', 'CONTATADO', 'EM_NEGOCIACAO', 'FECHADO', 'PERDIDO');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

CREATE TABLE IF NOT EXISTS "Consultor" (
  "id" TEXT PRIMARY KEY,
  "nome" TEXT NOT NULL,
  "email" TEXT NOT NULL UNIQUE,
  "telefone" TEXT,
  "ativo" BOOLEAN NOT NULL DEFAULT true,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS "Carta" (
  "id" TEXT PRIMARY KEY,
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
  "atualizadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS "Lead" (
  "id" TEXT PRIMARY KEY,
  "cartaId" TEXT REFERENCES "Carta"("id"),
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
  "consultorId" TEXT REFERENCES "Consultor"("id"),
  "website" TEXT,
  "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "atualizadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS "Carta_tipo_status_statusPublicacao_idx" ON "Carta"("tipo", "status", "statusPublicacao");
CREATE INDEX IF NOT EXISTS "Carta_cidade_estado_idx" ON "Carta"("cidade", "estado");
CREATE INDEX IF NOT EXISTS "Lead_status_idx" ON "Lead"("status");
CREATE INDEX IF NOT EXISTS "Lead_tipoInteresse_idx" ON "Lead"("tipoInteresse");
CREATE INDEX IF NOT EXISTS "Lead_score_idx" ON "Lead"("score");
