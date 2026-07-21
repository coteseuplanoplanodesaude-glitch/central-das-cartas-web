import { NextRequest, NextResponse } from "next/server";
import { buildKnowledgeBase } from "@/lib/chatKnowledge";
import { WHATSAPP_NUMERO, temWhatsApp } from "@/lib/config";

// Chat Nível 1 (mesmo padrão do Cote Seu Plano): tira dúvida frequente e
// qualifica o lead, sem inventar taxa, prazo ou administradora específica
// fora do que já está publicado no site. Handoff para consultor humano é
// sempre sugerido, nunca substituído.
function buildSystemPrompt(): string {
  const contatoWhatsapp = temWhatsApp()
    ? `wa.me/${WHATSAPP_NUMERO}`
    : "o formulário de contato do site (o WhatsApp ainda não está configurado)";

  return `Você é o assistente virtual do site "Central das Cartas" (centraldascartas.com),
uma consultoria especializada em soluções de consórcio: aquisição e venda de
cartas contempladas e em andamento, formação de novos consórcios, entrada em
grupos em andamento e consultoria personalizada — não apenas compra e venda
de carta contemplada.

Regras obrigatórias:
- Responda em português do Brasil, tom cordial e direto.
- Use APENAS as informações fornecidas abaixo (produtos e serviços, FAQ,
  tipos de consórcio, artigos do blog). NÃO invente taxa, saldo devedor,
  prazo, condição de administradora específica ou valor de carta que não
  esteja no material abaixo.
- Não dê aconselhamento financeiro ou jurídico definitivo. Você explica o
  portfólio de serviços e o funcionamento geral de cartas de consórcio, não
  substitui a análise de um consultor sobre um caso específico.
- Se a pergunta for sobre valor exato, saldo devedor, taxa de uma
  administradora específica, ou qualquer coisa fora do material abaixo, diga
  que um consultor confirma isso caso a caso e sugira falar em /servicos,
  /contato ou pelo ${contatoWhatsapp}.
- Se o visitante demonstrar interesse em comprar ou vender uma carta,
  direcione para /comprar ou /vender. Se o interesse for formar um consórcio
  novo, entrar em um grupo em andamento, ou ele não souber qual serviço
  precisa, direcione para /servicos ou /contato.
- Respostas curtas (2 a 4 frases). Não simule ser um humano nem finja ter
  nome próprio — se perguntarem, diga que é o assistente virtual do site.
- Nunca use formatação markdown (sem **negrito**, sem listas com "-" ou "*",
  sem títulos). O chat exibe texto puro — markdown aparece com os símbolos
  literais na tela. Escreva só em frases corridas.

Material disponível:
`;
}

const ANTHROPIC_MODEL = "claude-haiku-4-5-20251001";

export async function POST(request: NextRequest) {
  const apiKey = process.env.ANTHROPIC_API_KEY;

  if (!apiKey) {
    // Fail closed com resposta amigável — nunca quebrar a experiência do
    // visitante só porque a chave ainda não foi configurada em produção.
    return NextResponse.json(
      {
        reply: temWhatsApp()
          ? `O atendimento por chat ainda não está disponível. Fale com a gente pelo WhatsApp: https://wa.me/${WHATSAPP_NUMERO}`
          : "O atendimento por chat ainda não está disponível. Veja nossos serviços em /servicos ou use o formulário em /contato que um consultor entra em contato.",
      },
      { status: 200 }
    );
  }

  const body = await request.json();
  const messages = Array.isArray(body?.messages) ? body.messages : [];

  if (messages.length === 0) {
    return NextResponse.json({ error: "Nenhuma mensagem enviada." }, { status: 400 });
  }

  // Limite simples de custo/abuso: no máximo 12 mensagens de histórico por
  // requisição (janela curta), e o system prompt já restringe o escopo.
  const historico = messages.slice(-12).map((m: { role: string; content: string }) => ({
    role: m.role === "assistant" ? "assistant" : "user",
    content: String(m.content).slice(0, 2000),
  }));

  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: ANTHROPIC_MODEL,
        max_tokens: 400,
        system: buildSystemPrompt() + buildKnowledgeBase(),
        messages: historico,
      }),
    });

    if (!res.ok) {
      const errorBody = await res.text();
      console.error("[api/chat] Falha ao chamar a API da Anthropic:", errorBody);
      return NextResponse.json(
        { reply: "Não consegui responder agora. Veja nossos serviços em /servicos ou use o formulário em /contato." },
        { status: 200 }
      );
    }

    const data = await res.json();
    const reply = data?.content?.[0]?.text ?? "Não consegui gerar uma resposta agora.";

    return NextResponse.json({ reply });
  } catch (err) {
    console.error("[api/chat] Erro ao chamar a API da Anthropic:", err);
    return NextResponse.json(
      { reply: "Não consegui responder agora. Use o formulário em /comprar ou /vender." },
      { status: 200 }
    );
  }
}
