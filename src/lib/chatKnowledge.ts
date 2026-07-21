import { FAQ, PRODUTOS_SERVICOS } from "./marketplaceInfo";
import { getAllTiposConsorcio } from "./tiposConsorcio";
import { getAllPosts } from "./posts";

/**
 * Chat de IA Nível 1 (mesmo padrão do Cote Seu Plano, src/lib/chatKnowledge.ts).
 *
 * Base de conhecimento = SÓ o que já está publicado no site (FAQ, páginas de
 * tipo de consórcio, posts do blog). Decisão: não usar taxa, prazo ou
 * administradora específica que não esteja aqui, porque isso não pode ser
 * inventado (informação errada sobre condição financeira é grave e pode
 * gerar prejuízo real ao usuário).
 *
 * Se essa base crescer (o cliente mandar tabelas reais de administradora),
 * o próximo passo é ler esse material aqui em vez de/além do conteúdo do site.
 */
export function buildKnowledgeBase(): string {
  const tipos = getAllTiposConsorcio();
  const posts = getAllPosts();

  const produtosTexto = PRODUTOS_SERVICOS.map(
    (p) => `### ${p.titulo}\n${p.descricao}`
  ).join("\n\n");

  const faqTexto = FAQ.map((f) => `P: ${f.pergunta}\nR: ${f.resposta}`).join("\n\n");

  const tiposTexto = tipos
    .map((t) => {
      const faqEspecifico = t.faqEspecifico
        .map((f) => `  P: ${f.pergunta}\n  R: ${f.resposta}`)
        .join("\n");
      return `### ${t.nome}\n${t.resumo}\n${t.paragrafos.join(" ")}\n${faqEspecifico}`;
    })
    .join("\n\n");

  const postsTexto = posts
    .map((p) => `### Artigo do blog: ${p.titulo}\n${p.paragrafos.join(" ")}`)
    .join("\n\n");

  return `
## Nossos produtos e serviços
${produtosTexto}

## Perguntas frequentes gerais
${faqTexto}

## Tipos de consórcio
${tiposTexto}

## Artigos do blog (conteúdo de referência)
${postsTexto}
`.trim();
}
