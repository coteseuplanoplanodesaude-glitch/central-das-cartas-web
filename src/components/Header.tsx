"use client";

import Link from "next/link";
import { useState } from "react";
import LogoMark from "./LogoMark";

const LINKS = [
  { href: "/servicos", label: "Serviços" },
  { href: "/como-funciona", label: "Como funciona" },
  { href: "/tipos", label: "Tipos de consórcio" },
  { href: "/vitrine", label: "Vitrine de cartas" },
  { href: "/comprar", label: "Comprar carta" },
  { href: "/vender", label: "Vender carta" },
  { href: "/blog", label: "Blog" },
  { href: "/contato", label: "Contato" },
];

export default function Header() {
  const [menuAberto, setMenuAberto] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2" aria-label="Central das Cartas — página inicial">
          <LogoMark size={34} />
          <span className="text-lg font-bold text-primary">Central das Cartas</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/vender"
            className="hidden rounded-md bg-brand-gradient px-4 py-2 text-sm font-semibold text-white shadow-sm transition-transform duration-150 hover:-translate-y-0.5 hover:shadow-md sm:block"
          >
            Anunciar minha carta
          </Link>
          <button
            type="button"
            className="text-slate-600 md:hidden"
            aria-label="Abrir menu"
            aria-expanded={menuAberto}
            onClick={() => setMenuAberto((v) => !v)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {menuAberto && (
        <nav className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block py-2 text-sm font-medium text-slate-600 hover:text-primary"
              onClick={() => setMenuAberto(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/vender"
            className="mt-2 block rounded-md bg-brand-gradient px-4 py-2 text-center text-sm font-semibold text-white"
            onClick={() => setMenuAberto(false)}
          >
            Anunciar minha carta
          </Link>
        </nav>
      )}
    </header>
  );
}
