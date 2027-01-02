import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  camposFaltantesVerificacao,
  cartaVerificada,
  exigirVerificacaoParaPublicar,
} from "../src/lib/verificacaoCarta.ts";

const SEM_VERIFICACAO = {
  verificadoPor: null,
  verificadoEm: null,
  verificacaoEvidencia: null,
  verificacaoReferencia: null,
};

const VERIFICADA = {
  verificadoPor: "Consultora Teste",
  verificadoEm: new Date("2027-01-02T12:00:00Z"),
  verificacaoEvidencia: "E-mail da administradora confirmando a cota (protocolo anexo)",
  verificacaoReferencia: "CONF-2027-0001",
};

test("carta sem verificação: os quatro campos faltam e ela não está verificada", () => {
  assert.equal(camposFaltantesVerificacao(SEM_VERIFICACAO).length, 4);
  assert.equal(cartaVerificada(SEM_VERIFICACAO), false);
});

test("publicar sem verificação é recusado, nomeando tudo que falta", () => {
  assert.throws(
    () => exigirVerificacaoParaPublicar(SEM_VERIFICACAO, "PUBLICADA"),
    (erro: Error) => {
      assert.match(erro.message, /Publicação recusada/);
      assert.match(erro.message, /verificadoPor/);
      assert.match(erro.message, /verificadoEm/);
      assert.match(erro.message, /verificacaoEvidencia/);
      assert.match(erro.message, /verificacaoReferencia/);
      return true;
    }
  );
});

test("verificação parcial: a recusa nomeia só o que falta", () => {
  const parcial = { ...SEM_VERIFICACAO, verificadoPor: "Consultora Teste", verificadoEm: new Date() };
  const faltantes = camposFaltantesVerificacao(parcial);
  assert.equal(faltantes.length, 2);
  assert.throws(
    () => exigirVerificacaoParaPublicar(parcial, "PUBLICADA"),
    (erro: Error) => {
      assert.match(erro.message, /verificacaoEvidencia/);
      assert.match(erro.message, /verificacaoReferencia/);
      assert.doesNotMatch(erro.message, /Falta\(m\):[^.]*verificadoPor/);
      return true;
    }
  );
});

test("texto só com espaços conta como faltante", () => {
  const comEspacos = { ...VERIFICADA, verificacaoEvidencia: "   " };
  assert.equal(cartaVerificada(comEspacos), false);
  assert.throws(() => exigirVerificacaoParaPublicar(comEspacos, "PUBLICADA"), /verificacaoEvidencia/);
});

test("com os quatro campos preenchidos, publicar é permitido", () => {
  assert.equal(cartaVerificada(VERIFICADA), true);
  assert.deepEqual(camposFaltantesVerificacao(VERIFICADA), []);
  assert.doesNotThrow(() => exigirVerificacaoParaPublicar(VERIFICADA, "PUBLICADA"));
});

test("outras transições não exigem verificação", () => {
  for (const status of ["RASCUNHO", "EM_NEGOCIACAO", "VENDIDA", "REMOVIDA"]) {
    assert.doesNotThrow(() => exigirVerificacaoParaPublicar(SEM_VERIFICACAO, status), status);
  }
});

test("a trava está ligada na única transição de status e o registro existe na action", () => {
  const actions = readFileSync(new URL("../src/app/admin/cartas/actions.ts", import.meta.url), "utf8");
  assert.match(actions, /exigirVerificacaoParaPublicar\(carta, novoStatus\)/);
  assert.match(actions, /export async function registrarVerificacaoCarta/);
  // criarCarta nasce RASCUNHO por código — nenhum caminho cria carta já publicada.
  assert.match(actions, /statusPublicacao: "RASCUNHO"/);
});

test("vitrine pública não serializa nenhum campo de verificação", () => {
  const campos = ["verificadoPor", "verificadoEm", "verificacaoEvidencia", "verificacaoReferencia"];
  for (const pagina of ["../src/app/vitrine/page.tsx", "../src/app/vitrine/[id]/page.tsx"]) {
    const fonte = readFileSync(new URL(pagina, import.meta.url), "utf8");
    for (const campo of campos) {
      assert.doesNotMatch(fonte, new RegExp(campo), `${pagina} não pode expor ${campo}`);
    }
  }
  // E o tipo público recorta os campos, além dos dados do vendedor.
  const tipos = readFileSync(new URL("../src/types/carta.ts", import.meta.url), "utf8");
  for (const campo of campos) {
    assert.match(tipos, new RegExp(`"${campo}"`), `CartaPublica deve omitir ${campo}`);
  }
});
