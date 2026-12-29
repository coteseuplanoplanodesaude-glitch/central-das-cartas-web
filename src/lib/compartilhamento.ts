import type { Metadata } from "next";
import { SITE_URL } from "@/lib/config";

/**
 * Prévia social por jornada (WhatsApp, Facebook, Pinterest e X).
 * Imagens 1200x630 em /public/og, com URL absoluta. O og:url é o caminho
 * canônico sem query: os links compartilhados seguem com utm_* e a origem
 * chega ao formulário normalmente.
 */
export type ImagemOg = "og-vender" | "og-comprar" | "og-consorcio-novo" | "og-guia";

export function imagemOg(arquivo: ImagemOg, alt: string) {
  return { url: `${SITE_URL}/og/${arquivo}.png`, width: 1200, height: 630, alt };
}

export function compartilhamento(arquivo: ImagemOg, alt: string, caminho: string): Pick<Metadata, "openGraph" | "twitter"> {
  const imagem = imagemOg(arquivo, alt);
  return {
    openGraph: { type: "website", locale: "pt_BR", siteName: "Central das Cartas", url: `${SITE_URL}${caminho}`, images: [imagem] },
    twitter: { card: "summary_large_image", images: [imagem.url] },
  };
}
