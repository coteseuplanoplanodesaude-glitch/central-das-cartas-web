import type { TipoInteresse } from "@/types/lead";

/**
 * Lead scoring simples (mesmo padrão do Cote Seu Plano, src/lib/leadScoring.ts)
 * — regra por pontos, não machine learning. Objetivo: dar ao consultor uma
 * fila priorizada em vez de tratar todo lead como igual. Pesos abaixo são um
 * ponto de partida razoável, não dado validado — ajustar depois de acompanhar
 * no admin quais faixas de score realmente fecham mais (campo `score` já fica
 * salvo em cada lead, então dá pra comparar taxa de fechamento por faixa com
 * dado real).
 *
 * Score final fica entre 0 e 100.
 */

// No início de operação, oferta (quem quer VENDER uma carta) tende a ser o
// gargalo do marketplace — sem carta cadastrada, não há o que vender para
// quem quer comprar. Por isso pontua um pouco mais até o catálogo crescer;
// revisar esse peso quando houver volume real de cartas publicadas.
const PESO_TIPO_INTERESSE: Record<TipoInteresse, number> = {
  VENDER: 35,
  COMPRAR: 30,
  // Leads de formação/entrada em grupo/consultoria ainda não têm dado
  // histórico de taxa de fechamento — pontuação de partida igual à de
  // COMPRAR, revisar quando houver volume real no admin.
  FORMAR_CONSORCIO: 30,
  ENTRAR_GRUPO: 30,
  CONSULTORIA: 25,
};

interface LeadParaScore {
  tipoInteresse: TipoInteresse;
  tipoConsorcio?: string | null;
  telefone?: string | null;
  email?: string | null;
  mensagem?: string | null;
}

export function calcularLeadScore(lead: LeadParaScore): number {
  let score = 0;

  score += PESO_TIPO_INTERESSE[lead.tipoInteresse] ?? 25;

  // Informou o tipo de consórcio (imóvel/veículo/moto/serviços) = lead mais
  // qualificado, dá pra rotear direto para o consultor certo.
  if (lead.tipoConsorcio && lead.tipoConsorcio.trim() !== "") {
    score += 20;
  }

  // Telefone com DDD válido de 2 dígitos + número (10 ou 11 dígitos) —
  // filtro simples de qualidade de dado, não é validação completa.
  const telefoneDigitos = (lead.telefone ?? "").replace(/\D/g, "");
  if (telefoneDigitos.length >= 10 && telefoneDigitos.length <= 11) {
    score += 20;
  }

  // E-mail em domínio corporativo (não gmail/hotmail/yahoo/outlook) pode
  // indicar comprador/vendedor institucional, negociação de maior valor.
  const dominiosPessoais = ["gmail.com", "hotmail.com", "yahoo.com", "outlook.com", "icloud.com"];
  const dominioEmail = (lead.email ?? "").split("@")[1]?.toLowerCase();
  if (dominioEmail && !dominiosPessoais.includes(dominioEmail)) {
    score += 10;
  }

  // Mensagem preenchida = deu mais contexto voluntariamente, sinal de
  // intenção real (ex.: já descreveu a carta ou o que procura).
  if (lead.mensagem && lead.mensagem.trim().length > 0) {
    score += 15;
  }

  return Math.min(score, 100);
}

/** Faixa de prioridade pra exibir no admin (cor/label), não é usada no cálculo. */
export function faixaDoScore(score: number): "alta" | "media" | "baixa" {
  if (score >= 60) return "alta";
  if (score >= 35) return "media";
  return "baixa";
}
