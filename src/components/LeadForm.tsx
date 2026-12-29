"use client";

import { FormEvent, useState } from "react";
import type { NovoLeadInput, TipoInteresse } from "@/types/lead";
import { trackEvent } from "./GoogleAnalytics";
import { TIPO_CONSORCIO_LABEL } from "@/lib/tiposConsorcio";
import AvisoPrivacidadeForm from "./AvisoPrivacidadeForm";
import { VERSAO_POLITICA } from "@/lib/consentimentoLead";

/** Texto do campo de mensagem, por tipo de interesse. */
const LABEL_MENSAGEM: Record<TipoInteresse, string> = {
  VENDER: "Conte sobre sua carta",
  COMPRAR: "O que você procura",
  FORMAR_CONSORCIO: "Conte o que você quer conquistar",
  ENTRAR_GRUPO: "Conte o que você procura",
  CONSULTORIA: "Conte sua situação",
};

const PLACEHOLDER_MENSAGEM: Record<TipoInteresse, string> = {
  VENDER: "Ex.: administradora, valor de crédito aproximado, parcelas restantes...",
  COMPRAR: "Ex.: faixa de valor de crédito, urgência, região...",
  FORMAR_CONSORCIO: "Ex.: tipo de bem, valor aproximado, prazo desejado...",
  ENTRAR_GRUPO: "Ex.: tipo de consórcio, valor de crédito, prazo que você busca...",
  CONSULTORIA: "Ex.: objetivo, valor disponível, prazo — um consultor te ajuda a definir a melhor estratégia.",
};

const LABEL_BOTAO: Record<TipoInteresse, string> = {
  VENDER: "Quero anunciar minha carta",
  COMPRAR: "Quero encontrar uma carta",
  FORMAR_CONSORCIO: "Quero formar um consórcio novo",
  ENTRAR_GRUPO: "Quero entrar em um grupo em andamento",
  CONSULTORIA: "Quero uma consultoria especializada",
};

const TIPOS_CONSORCIO: NonNullable<NovoLeadInput["tipoConsorcio"]>[] = [
  "IMOVEL",
  "VEICULO",
  "MOTO",
  "SERVICOS",
];

/**
 * Monta um bloco de texto estruturado com os detalhes da carta informados no
 * formulário de venda (administradora, valores, saldo devedor etc.) para
 * viajar dentro de "mensagem" — ver comentário em handleSubmit sobre por que
 * não são colunas dedicadas ainda.
 */
function montarDetalhesCartaVenda(form: FormData): string {
  const campos: [string, string][] = [
    ["Administradora", String(form.get("administradora") ?? "").trim()],
    ["Valor da carta", String(form.get("valorCarta") ?? "").trim()],
    ["Valor do crédito", String(form.get("valorCredito") ?? "").trim()],
    ["Carta contemplada?", String(form.get("contemplada") ?? "").trim()],
    ["Saldo devedor", String(form.get("saldoDevedor") ?? "").trim()],
    ["Parcela atual", String(form.get("parcelaAtual") ?? "").trim()],
    ["Cidade", String(form.get("cidadeCarta") ?? "").trim()],
  ];
  const linhas = campos.filter(([, valor]) => valor.length > 0).map(([rotulo, valor]) => `${rotulo}: ${valor}`);
  return linhas.length > 0 ? `Detalhes da carta informados no formulário:\n${linhas.join("\n")}` : "";
}

/**
 * Formulário de captura de lead reutilizável para /comprar e /vender —
 * melhoria sobre o padrão do Cote Seu Plano (que tinha um único
 * CotacaoForm.tsx fixo): aqui um único componente atende os dois fluxos via
 * prop `tipoInteresse`, evitando duplicar toda a lógica de envio/honeypot/
 * rate limit em dois arquivos quase idênticos.
 */
export default function LeadForm({
  tipoInteresse,
  cartaId,
}: {
  tipoInteresse: TipoInteresse;
  /** Preenchido quando o formulário parte de uma carta específica na
   * vitrine (/vitrine/[id]) — liga o lead a essa carta em vez de ficar
   * solto, para o consultor saber exatamente qual oferta gerou o contato. */
  cartaId?: string;
}) {
  const [status, setStatus] = useState<"idle" | "loading" | "sucesso" | "erro">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");

    // Guardamos a referência do elemento <form> ANTES do await — o evento
    // sintético do React zera "currentTarget" assim que a função passa por
    // um await, então usar event.currentTarget depois do fetch derruba com
    // TypeError mesmo com o lead já salvo no banco.
    const formEl = event.currentTarget;
    const form = new FormData(formEl);
    const tipoConsorcioValor = String(form.get("tipoConsorcio") ?? "");
    const mensagemDigitada = String(form.get("mensagem") ?? "");

    // Em /vender, os campos detalhados da carta ainda não têm coluna própria
    // no banco (isso exigiria migração do model Carta) — por ora, viajam
    // dentro de "mensagem" como texto estruturado, que o consultor já lê no
    // painel /admin/leads. Promover para colunas dedicadas fica documentado
    // no ROADMAP como melhoria de Fase 2.
    const detalhesCarta =
      tipoInteresse === "VENDER" ? montarDetalhesCartaVenda(form) : "";

    const payload: NovoLeadInput = {
      nome: String(form.get("nome") ?? ""),
      email: String(form.get("email") ?? ""),
      telefone: String(form.get("telefone") ?? ""),
      tipoInteresse,
      tipoConsorcio: tipoConsorcioValor
        ? (tipoConsorcioValor as NovoLeadInput["tipoConsorcio"])
        : undefined,
      cartaId,
      mensagem: [detalhesCarta, mensagemDigitada].filter(Boolean).join("\n\n"),
      // Honeypot: campo invisível para humanos. Bot que preenche tudo
      // automaticamente costuma preencher isso também.
      website: String(form.get("website") ?? ""),
      consentimento: form.get("consentimento") === "on",
      consentimentoVersao: VERSAO_POLITICA,
    };

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Falha ao enviar");
      setStatus("sucesso");
      // KPI: taxa de conversão do funil de comprar/vender (evento GA4).
      trackEvent("generate_lead", { tipo_interesse: tipoInteresse });
      formEl.reset();
    } catch {
      setStatus("erro");
      trackEvent("lead_form_error");
    }
  }

  if (status === "sucesso") {
    return (
      <p className="rounded-md bg-green-50 p-4 text-green-800">
        Recebemos sua solicitação! Um consultor entrará em contato em breve.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-lg space-y-4">
      {/* Honeypot anti-spam: escondido via CSS, invisível para humanos, mas
          preenchido por bots que autocompletam formulários. Não usar
          display:none (alguns bots detectam), por isso off-screen. */}
      <div aria-hidden="true" className="absolute -left-[9999px]" tabIndex={-1}>
        <label htmlFor="website">Não preencher</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div>
        <label className="block text-sm font-medium">Nome completo</label>
        <input name="nome" required className="mt-1 w-full rounded-md border border-slate-300 p-2" />
      </div>
      <div>
        <label className="block text-sm font-medium">E-mail</label>
        <input name="email" type="email" required className="mt-1 w-full rounded-md border border-slate-300 p-2" />
      </div>
      <div>
        <label className="block text-sm font-medium">Telefone / WhatsApp</label>
        <input name="telefone" required className="mt-1 w-full rounded-md border border-slate-300 p-2" />
      </div>
      <div>
        <label className="block text-sm font-medium">Tipo de consórcio</label>
        <select name="tipoConsorcio" className="mt-1 w-full rounded-md border border-slate-300 p-2">
          <option value="">Selecione (opcional)</option>
          {TIPOS_CONSORCIO.map((tipo) => (
            <option key={tipo} value={tipo}>
              {TIPO_CONSORCIO_LABEL[tipo]}
            </option>
          ))}
        </select>
      </div>
      {tipoInteresse === "VENDER" && (
        <div className="rounded-md border border-slate-200 bg-slate-50 p-4">
          <p className="text-sm font-semibold text-primary">Detalhes da sua carta</p>
          <p className="mt-1 text-xs text-slate-500">
            Opcional, mas quanto mais informações, mais rápida e precisa fica a
            avaliação do consultor.
          </p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-slate-600">Administradora</label>
              <input
                name="administradora"
                className="mt-1 w-full rounded-md border border-slate-300 p-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600">Cidade</label>
              <input
                name="cidadeCarta"
                className="mt-1 w-full rounded-md border border-slate-300 p-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600">Valor da carta (R$)</label>
              <input
                name="valorCarta"
                type="number"
                min="0"
                step="0.01"
                className="mt-1 w-full rounded-md border border-slate-300 p-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600">Valor do crédito (R$)</label>
              <input
                name="valorCredito"
                type="number"
                min="0"
                step="0.01"
                className="mt-1 w-full rounded-md border border-slate-300 p-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600">Saldo devedor (R$)</label>
              <input
                name="saldoDevedor"
                type="number"
                min="0"
                step="0.01"
                className="mt-1 w-full rounded-md border border-slate-300 p-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600">Parcela atual (R$)</label>
              <input
                name="parcelaAtual"
                type="number"
                min="0"
                step="0.01"
                className="mt-1 w-full rounded-md border border-slate-300 p-2 text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-600">Carta contemplada?</label>
              <select
                name="contemplada"
                defaultValue=""
                className="mt-1 w-full rounded-md border border-slate-300 p-2 text-sm"
              >
                <option value="">Selecione (opcional)</option>
                <option value="Sim">Sim, já contemplada</option>
                <option value="Não">Não, ainda em andamento</option>
              </select>
            </div>
          </div>
          <p className="mt-3 text-xs text-slate-500">
            Documentos (contrato, boleto) não são anexados aqui ainda — depois do
            envio, um consultor combina com você o melhor jeito de recebê-los por
            WhatsApp ou e-mail.
          </p>
        </div>
      )}
      <div>
        <label className="block text-sm font-medium">{LABEL_MENSAGEM[tipoInteresse]}</label>
        <textarea
          name="mensagem"
          rows={3}
          placeholder={PLACEHOLDER_MENSAGEM[tipoInteresse]}
          className="mt-1 w-full rounded-md border border-slate-300 p-2"
        />
      </div>
      <AvisoPrivacidadeForm />
      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full rounded-md bg-brand-gradient px-6 py-3 font-semibold text-white hover:opacity-90 disabled:opacity-60"
      >
        {status === "loading" ? "Enviando..." : LABEL_BOTAO[tipoInteresse]}
      </button>
      {status === "erro" && (
        <p className="text-red-600">Não foi possível enviar agora. Tente novamente.</p>
      )}
    </form>
  );
}
