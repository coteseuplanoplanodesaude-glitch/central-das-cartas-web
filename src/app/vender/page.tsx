import type { Metadata } from "next";
import { compartilhamento } from "@/lib/compartilhamento";
import { SITE_URL } from "@/lib/config";
import JornadaCentral from "@/components/JornadaCentral";
import { JORNADA_VENDER } from "@/lib/jornadas";

export const metadata: Metadata = {
  ...compartilhamento("og-vender", "Venda sua carta contemplada com segurança", "/vender"),
  title: "Vender minha carta de consórcio com segurança",
  description:
    "Cadastre sua cota de consórcio para avaliação. Conferimos os dados na administradora antes de qualquer anúncio ou valor.",
  alternates: {
    canonical: `${SITE_URL}/vender`,
  },
};

export default function VenderPage() {
  return <JornadaCentral jornada={JORNADA_VENDER} tipoInteresse="VENDER" />;
}
