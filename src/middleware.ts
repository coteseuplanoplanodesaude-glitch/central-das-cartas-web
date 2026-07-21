import { NextRequest, NextResponse } from "next/server";

/**
 * Protege tudo em /admin, e o GET de /api/leads, com autenticação HTTP Basic
 * — mesmo padrão do Cote Seu Plano (src/middleware.ts).
 *
 * Configuração: defina ADMIN_USER e ADMIN_PASSWORD no .env.
 * Falha fechada de propósito — se as variáveis não estiverem definidas,
 * o acesso é bloqueado (nunca deixamos dado de lead aberto por engano).
 *
 * POST em /api/leads fica de fora de propósito: é o endpoint público que os
 * formulários de comprar/vender usam para criar lead, sem login. Só o GET
 * (que lista leads com nome/e-mail/telefone — dado pessoal, LGPD) exige
 * autenticação.
 */
export function middleware(request: NextRequest) {
  if (request.nextUrl.pathname === "/api/leads" && request.method !== "GET") {
    return NextResponse.next();
  }

  const adminUser = process.env.ADMIN_USER;
  const adminPassword = process.env.ADMIN_PASSWORD;

  const negarAcesso = () =>
    new NextResponse("Acesso restrito.", {
      status: 401,
      headers: { "WWW-Authenticate": 'Basic realm="Painel administrativo"' },
    });

  if (!adminUser || !adminPassword) {
    // Sem credenciais configuradas: bloqueia tudo (fail closed).
    return negarAcesso();
  }

  const authHeader = request.headers.get("authorization");
  if (!authHeader?.startsWith("Basic ")) {
    return negarAcesso();
  }

  const base64Credentials = authHeader.slice("Basic ".length);
  let decoded: string;
  try {
    decoded = atob(base64Credentials);
  } catch {
    return negarAcesso();
  }

  const separatorIndex = decoded.indexOf(":");
  const user = decoded.slice(0, separatorIndex);
  const password = decoded.slice(separatorIndex + 1);

  if (user !== adminUser || password !== adminPassword) {
    return negarAcesso();
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/api/leads"],
};
