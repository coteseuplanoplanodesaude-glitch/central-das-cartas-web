import Link from "next/link";
import {
  EMAIL_CONTATO,
  temWhatsApp,
  WHATSAPP_NUMERO,
  temInstagramMelhorseguros,
  INSTAGRAM_MELHORSEGUROS,
  CNPJ,
} from "@/lib/config";

export default function Footer() {
  const ano = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-accent/30 bg-deep text-white">
      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full border border-accent/20" />
      <div className="pointer-events-none absolute -bottom-36 left-1/4 h-64 w-64 rounded-full border border-accent/10" />
      <div className="relative mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <span className="text-lg font-bold">Central das Cartas</span>
            <p className="mt-2 max-w-xs text-sm text-white/70">
              Consultoria especializada em soluções de consórcio: compra, venda,
              formação de grupo novo e entrada em grupo em andamento.
            </p>
            <p className="mt-2 max-w-xs text-sm text-white/70">
              Central das Cartas faz parte do grupo Melhor Seguros.
            </p>
            {temInstagramMelhorseguros() && (
              <a
                href={INSTAGRAM_MELHORSEGUROS}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-sm font-medium text-white/80 hover:text-white hover:underline"
              >
                Siga a Melhor Seguros no Instagram
              </a>
            )}
          </div>
          <div>
            <span className="text-sm font-semibold uppercase tracking-wide text-white/60">
              Navegação
            </span>
            <ul className="mt-3 space-y-2 text-sm text-white/80">
              <li><Link href="/servicos">Serviços</Link></li>
              <li><Link href="/como-funciona">Como funciona</Link></li>
              <li><Link href="/tipos">Tipos de consórcio</Link></li>
              <li><Link href="/vitrine">Vitrine de cartas</Link></li>
              <li><Link href="/comprar">Comprar carta</Link></li>
              <li><Link href="/vender">Vender carta</Link></li>
              <li><Link href="/o-que-e-carta-de-credito-contemplada">O que é carta de crédito contemplada</Link></li>
              <li><Link href="/rio-de-janeiro">Consórcio no Rio de Janeiro</Link></li>
              <li><Link href="/blog">Blog</Link></li>
            </ul>
          </div>
          <div>
            <span className="text-sm font-semibold uppercase tracking-wide text-white/60">
              Contato
            </span>
            <ul className="mt-3 space-y-2 text-sm text-white/80">
              {temWhatsApp() && <li>WhatsApp: {WHATSAPP_NUMERO}</li>}
              {EMAIL_CONTATO && <li>{EMAIL_CONTATO}</li>}
              {!temWhatsApp() && !EMAIL_CONTATO && (
                <li className="text-white/50">Dados de contato pendentes de cadastro</li>
              )}
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-white/10 pt-6 text-xs text-white/50">
          © {ano} Central das Cartas — CNPJ {CNPJ}. A Central das Cartas atua na
          intermediação de cartas de consórcio; a formalização da cessão de cota
          segue as regras da administradora responsável por cada consórcio.
        </div>
      </div>
    </footer>
  );
}
