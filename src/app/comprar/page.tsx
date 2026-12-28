import type { Metadata } from "next";
import { compartilhamento } from "@/lib/compartilhamento";
import { SITE_URL } from "@/lib/config";
import JornadaCentral from "@/components/JornadaCentral";
import { JORNADA_COMPRAR } from "@/lib/jornadas";

export const metadata: Metadata = {
  ...compartilhamento("og-comprar", "Lista de espera para cartas contempladas verificadas", "/comprar"),
  title: "Comprar carta de consórcio",
  description:
    "Lista de espera para cartas de consórcio contempladas verificadas na administradora. Hoje não há cartas anunciadas.",
  alternates: {
    canonical: `${SITE_URL}/comprar`,
  },
};

export default function ComprarPage() {
  return <JornadaCentral jornada={JORNADA_COMPRAR} tipoInteresse="COMPRAR" />;
}
