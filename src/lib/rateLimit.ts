import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

/**
 * Rate limiting em /api/leads (mesmo padrão do Cote Seu Plano,
 * src/lib/rateLimit.ts): Upstash Redis, free tier, compatível com Vercel
 * serverless.
 *
 * Sem UPSTASH_REDIS_REST_URL/TOKEN configurados, o rate limit fica
 * desativado (permite tudo) em vez de derrubar o formulário de comprar/vender
 * — mesmo princípio fail-safe já usado em whatsapp.ts/notifications.ts. Não é
 * "fail closed" aqui de propósito: bloquear um lead real por falta de
 * configuração de infraestrutura seria pior do que não ter rate limit ainda.
 */
let ratelimit: Ratelimit | null = null;

function getRatelimit(): Ratelimit | null {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (!url || !token) return null;

  if (!ratelimit) {
    const redis = new Redis({ url, token });
    // 5 envios a cada 10 minutos por IP — generoso para uso humano normal,
    // suficiente para barrar bot simples. Ajustar depois com dado real de
    // abuso, se aparecer.
    ratelimit = new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(5, "10 m"),
      prefix: "ratelimit:leads",
    });
  }

  return ratelimit;
}

export async function checarRateLimitLead(identificador: string): Promise<{ permitido: boolean }> {
  const rl = getRatelimit();

  if (!rl) {
    console.log(
      "[checarRateLimitLead] UPSTASH_REDIS_REST_URL/TOKEN não configurados — rate limit desativado."
    );
    return { permitido: true };
  }

  try {
    const { success } = await rl.limit(identificador);
    return { permitido: success };
  } catch (err) {
    // Falha do Upstash não deve derrubar o formulário de comprar/vender.
    console.error("[checarRateLimitLead] Erro ao consultar Upstash:", err);
    return { permitido: true };
  }
}
