import { test } from "node:test";
import assert from "node:assert/strict";
import {
  FILTRO_LEADS_NAO_SINTETICOS,
  PREFIXO_ORIGEM_SINTETICA,
  ehOrigemSintetica,
} from "../src/lib/leadSintetico.ts";

test("sintético é só a origem que começa com 'teste-'", () => {
  assert.equal(PREFIXO_ORIGEM_SINTETICA, "teste-");
  assert.equal(ehOrigemSintetica("teste-homologacao-0201"), true);
  assert.equal(ehOrigemSintetica("teste-integracao-central-mcc"), true);
  assert.equal(ehOrigemSintetica("teste-"), true);
  assert.equal(ehOrigemSintetica("google"), false);
  assert.equal(ehOrigemSintetica("vitrine"), false);
  assert.equal(ehOrigemSintetica("TESTE-prova"), false);
  assert.equal(ehOrigemSintetica("xteste-prova"), false);
  assert.equal(ehOrigemSintetica(""), false);
  assert.equal(ehOrigemSintetica(null), false);
  assert.equal(ehOrigemSintetica(undefined), false);
});

// Interpreta o fragmento Prisma para uma linha, com a semântica do
// banco: startsWith sobre NULL não é verdadeiro nem falso — é por isso
// que o fragmento tem o ramo explícito `origem: null`.
function selecionadoPeloFiltro(origem: string | null): boolean {
  const ramos = FILTRO_LEADS_NAO_SINTETICOS.OR as Array<Record<string, unknown>>;
  return ramos.some((ramo) => {
    if (ramo.origem === null) return origem === null;
    const not = ramo.NOT as { origem: { startsWith: string } } | undefined;
    if (not) return !(origem !== null && origem.startsWith(not.origem.startsWith));
    return false;
  });
}

test("filtro do follow-up: sintético fora; real e sem origem dentro", () => {
  assert.equal(selecionadoPeloFiltro("teste-homologacao-0201"), false);
  assert.equal(selecionadoPeloFiltro("teste-"), false);
  assert.equal(selecionadoPeloFiltro("google"), true);
  assert.equal(selecionadoPeloFiltro("vitrine"), true);
  assert.equal(selecionadoPeloFiltro(null), true);
});
