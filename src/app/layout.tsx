import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import ChatWidget from "@/components/ChatWidget";
import AvisoCookies from "@/components/AvisoCookies";
import WhatsAppFlutuante from "@/components/WhatsAppFlutuante";
import { SITE_URL } from "@/lib/config";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Central das Cartas — Consultoria especializada em consórcios",
    template: "%s | Central das Cartas",
  },
  description:
    "Consultoria em consórcios no Rio de Janeiro: compre ou venda cartas contempladas, forme um consórcio novo ou entre em um grupo em andamento.",
  alternates: { canonical: SITE_URL },
  // Verificação de propriedade no Google Search Console (27/07/2026). O
  // código vem do .env (NEXT_PUBLIC_GSC_VERIFICATION) porque ainda não foi
  // gerado — enquanto a variável não existir, nenhuma meta tag é emitida,
  // em vez de emitir uma tag com código falso. Para ativar: Search Console
  // > Adicionar propriedade > prefixo de URL (https://www.centraldascartas.com)
  // > método "Tag HTML" > copiar só o valor do content= para o .env local e
  // para o Vercel (Production) > redeploy > clicar em Verificar.
  ...(process.env.NEXT_PUBLIC_GSC_VERIFICATION
    ? { verification: { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } }
    : {}),
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Central das Cartas",
  },
  twitter: {
    card: "summary",
    title: "Central das Cartas — Consultoria especializada em consórcios",
    description:
      "Consultoria em consórcios no Rio de Janeiro: compre ou venda cartas contempladas, forme um consórcio novo ou entre em um grupo em andamento.",
  },
};

// Schema.org Organization — mesmo padrão do Cote Seu Plano (InsuranceAgency
// lá; aqui "Organization" genérico, porque a Central das Cartas não é uma
// instituição financeira regulada, é consultoria/intermediária de negociação).
// Reposicionamento (21/07/2026): descrição ampliada para refletir o
// portfólio completo (não só compra/venda de carta contemplada) — ver
// lib/marketplaceInfo.ts > PRODUTOS_SERVICOS.
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Central das Cartas",
  description:
    "Consultoria especializada em consórcios: aquisição e venda de cartas contempladas e em andamento, formação de novos consórcios, entrada em grupos em andamento e consultoria personalizada para pessoas físicas e jurídicas.",
  url: SITE_URL,
  // Confirmado pelo cliente (21/07/2026): a Central das Cartas faz parte do
  // grupo Melhor Seguros.
  parentOrganization: {
    "@type": "Organization",
    name: "Grupo Melhor Seguros",
  },
  // Reforço de SEO local (22/07/2026, auditoria de SEO): área de atuação
  // real e já declarada em todo o site (RJ e região) — não é endereço
  // fabricado, é o mercado-alvo já documentado em ROADMAP.md e nos textos
  // do próprio site.
  areaServed: {
    "@type": "State",
    name: "Rio de Janeiro",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <head>
        {/* Preconnect/dns-prefetch para o GA4 (único domínio externo
            carregado no cliente hoje) — mesmo ganho de performance já
            aplicado no Cote Seu Plano. */}
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://www.google-analytics.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />
      </head>
      <body className="flex min-h-screen flex-col bg-white font-sans text-slate-900">
        <GoogleAnalytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <ChatWidget />
        <AvisoCookies />
        <WhatsAppFlutuante />
      </body>
    </html>
  );
}
