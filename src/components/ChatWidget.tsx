"use client";

import { useState } from "react";
import { WHATSAPP_NUMERO, temWhatsApp } from "@/lib/config";

interface Mensagem {
  role: "user" | "assistant";
  content: string;
}

const MENSAGEM_INICIAL: Mensagem = {
  role: "assistant",
  content:
    "Olá! Posso ajudar com dúvidas sobre como comprar ou vender uma carta de consórcio contemplada. Se preferir, também dá pra falar direto com um consultor.",
};

/**
 * Chat Nível 1 (mesmo padrão do Cote Seu Plano): tira dúvida + qualifica
 * lead, com CTA fixo de comprar/vender para handoff a qualquer momento — o
 * chat nunca é a única porta de saída, mesmo se a resposta da IA falhar.
 */
export default function ChatWidget() {
  const [aberto, setAberto] = useState(false);
  const [mensagens, setMensagens] = useState<Mensagem[]>([MENSAGEM_INICIAL]);
  const [entrada, setEntrada] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function enviarMensagem() {
    const texto = entrada.trim();
    if (!texto || carregando) return;

    const novasMensagens: Mensagem[] = [...mensagens, { role: "user", content: texto }];
    setMensagens(novasMensagens);
    setEntrada("");
    setCarregando(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: novasMensagens }),
      });
      const data = await res.json();
      setMensagens((atual) => [
        ...atual,
        { role: "assistant", content: data.reply ?? "Não consegui responder agora." },
      ]);
    } catch {
      setMensagens((atual) => [
        ...atual,
        {
          role: "assistant",
          content: temWhatsApp()
            ? `Não consegui responder agora. Fale com a gente pelo WhatsApp: https://wa.me/${WHATSAPP_NUMERO}`
            : "Não consegui responder agora. Use o formulário em /comprar ou /vender.",
        },
      ]);
    } finally {
      setCarregando(false);
    }
  }

  if (!aberto) {
    return (
      <button
        onClick={() => setAberto(true)}
        className="fixed bottom-5 right-5 z-50 rounded-full bg-brand-gradient px-5 py-3 text-sm font-semibold text-white shadow-lg hover:opacity-90"
        aria-label="Abrir chat"
      >
        💬 Tire suas dúvidas
      </button>
    );
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex h-[28rem] w-80 flex-col rounded-lg border border-slate-200 bg-white shadow-xl">
      <div className="flex items-center justify-between rounded-t-lg bg-brand-gradient px-4 py-3">
        <span className="text-sm font-semibold text-white">Central das Cartas</span>
        <button
          onClick={() => setAberto(false)}
          className="text-white hover:text-white/70"
          aria-label="Fechar chat"
        >
          ✕
        </button>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto p-4">
        {mensagens.map((m, i) => (
          <div
            key={i}
            className={
              m.role === "user"
                ? "ml-8 rounded-lg bg-primary/10 p-2 text-sm text-slate-800"
                : "mr-8 rounded-lg bg-slate-100 p-2 text-sm text-slate-700"
            }
          >
            {m.content}
          </div>
        ))}
        {carregando && <div className="mr-8 text-sm text-slate-400">Digitando…</div>}
      </div>

      <div className="border-t border-slate-200 p-3">
        <div className="mb-2 flex gap-2">
          <a
            href="/comprar"
            className="flex-1 rounded-md bg-primary/10 px-3 py-2 text-center text-xs font-semibold text-primary hover:bg-primary/20"
          >
            Quero comprar
          </a>
          <a
            href="/vender"
            className="flex-1 rounded-md bg-primary/10 px-3 py-2 text-center text-xs font-semibold text-primary hover:bg-primary/20"
          >
            Quero vender
          </a>
        </div>
        <div className="flex gap-2">
          <input
            value={entrada}
            onChange={(e) => setEntrada(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && enviarMensagem()}
            placeholder="Digite sua dúvida..."
            className="flex-1 rounded-md border border-slate-300 px-3 py-2 text-sm"
          />
          <button
            onClick={enviarMensagem}
            disabled={carregando}
            className="rounded-md bg-primary px-3 py-2 text-sm font-semibold text-white hover:bg-primary-light disabled:opacity-50"
          >
            Enviar
          </button>
        </div>
      </div>
    </div>
  );
}
