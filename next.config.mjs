/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Fotos de banco de imagem gratuito (Unsplash, licença livre para uso
    // comercial) usadas na home e nas páginas de tipo de consórcio — sem
    // isso o next/image bloqueia a otimização de imagem de domínio externo.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        // Correção de 17/08/2026: a home publicada em produção usa uma foto
        // de hero hospedada neste domínio de preview/dev (não é o domínio
        // final do site). Liberado aqui como rede de segurança para o
        // next/image não bloquear a otimização enquanto a foto não é migrada
        // para public/images/ (ver auditoria de SEO leve de 17/08 — este
        // domínio de dev não deveria ser dependência de produção a longo
        // prazo, pode cair a qualquer momento).
        protocol: "https",
        hostname: "central-das-cartas.claudiomelhorseguros.chatgpt.site",
      },
    ],
  },
  // Canonicalização www (09/08/2026) — auditoria de SEO (23/07/2026) encontrou
  // title/meta description duplicados na home, mesma causa provável do Cote Seu
  // Plano: centraldascartas.com e www.centraldascartas.com indexados como duas
  // páginas iguais (o canonical/metadataBase do site já usa www, ver SITE_URL
  // em src/lib/config.ts). Redirect 301 permanente do apex para www.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "centraldascartas.com" }],
        destination: "https://www.centraldascartas.com/:path*",
        permanent: true,
      },
    ];
  },
};
export default nextConfig;
