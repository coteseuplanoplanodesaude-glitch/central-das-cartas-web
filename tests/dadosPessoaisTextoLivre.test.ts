import { test } from "node:test";
import assert from "node:assert/strict";
import {
  detectarDadosPessoais,
  garantirDescricaoPublicavel,
} from "../src/lib/dadosPessoaisTextoLivre.ts";

const tiposDe = (texto: string) => detectarDadosPessoais(texto).map((d) => d.tipo);

test("publicação recusada com telefone brasileiro na descrição", () => {
  assert.ok(tiposDe("Falar com o dono no (11) 98765-4321").includes("telefone"));
  assert.ok(detectarDadosPessoais("Chama no Whats 11 98765 4321").length > 0);
  assert.ok(detectarDadosPessoais("Meu número é 11987654321").length > 0);
  assert.ok(detectarDadosPessoais("Telefone fixo 11 3456-7890").length > 0);
  assert.throws(
    () => garantirDescricaoPublicavel("Interessados: (21) 99999-0000"),
    /Publicação bloqueada/
  );
});

test("publicação recusada com CPF e com e-mail na descrição", () => {
  assert.ok(tiposDe("CPF do vendedor: 123.456.789-09").includes("CPF"));
  assert.ok(tiposDe("Manda e-mail pra vendedor@exemplo.com").includes("e-mail"));
  assert.throws(() => garantirDescricaoPublicavel("cpf 123.456.789-09"), /remova o dado/i);
  assert.throws(() => garantirDescricaoPublicavel("contato: eu@meumail.com.br"), /dado pessoal/);
});

test("publicação aceita com descrição limpa", () => {
  const limpa =
    "Carta contemplada em São Paulo, crédito de R$ 250.000, pronta para transferência, em até 36 parcelas.";
  assert.deepEqual(detectarDadosPessoais(limpa), []);
  assert.doesNotThrow(() => garantirDescricaoPublicavel(limpa));
  assert.deepEqual(detectarDadosPessoais(""), []);
  assert.deepEqual(detectarDadosPessoais(null), []);
  assert.deepEqual(detectarDadosPessoais(undefined), []);
});
