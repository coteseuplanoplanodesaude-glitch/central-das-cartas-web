"use client";

import { useEffect, useState } from "react";

export interface TocItem {
  id: string;
  titulo: string;
}

// Índice lateral com scroll-spy (29/07/2026, replicado do Cote Seu Plano) —
// usa IntersectionObserver em vez de listener de scroll bruto: mais barato
// em performance (não roda a cada pixel de scroll) e é a API recomendada
// para esse tipo de destaque de seção ativa. Em telas pequenas o índice não
// aparece (fica só o conteúdo corrido) — colocar um índice fixo competindo
// com espaço de tela pequena prejudicaria a experiência mobile.
export default function TocSidebar({ itens }: { itens: TocItem[] }) {
  const [ativoId, setAtivoId] = useState<string>(itens[0]?.id ?? "");

  useEffect(() => {
    const elementos = itens
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elementos.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visiveis = entries.filter((entry) => entry.isIntersecting);
        if (visiveis.length > 0) {
          setAtivoId(visiveis[0].target.id);
        }
      },
      { rootMargin: "-96px 0px -70% 0px", threshold: 0 }
    );

    elementos.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [itens]);

  if (itens.length === 0) return null;

  return (
    <nav
      aria-label="Índice do artigo"
      className="sticky top-24 hidden max-h-[calc(100vh-7rem)] w-64 flex-none overflow-y-auto pr-2 lg:block"
    >
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Nesta página</p>
      <ul className="mt-3 space-y-1 border-l border-slate-200">
        {itens.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className={`block border-l-2 py-1.5 pl-4 text-sm transition-colors ${
                ativoId === item.id
                  ? "border-accent font-semibold text-accent"
                  : "border-transparent text-slate-500 hover:text-primary"
              }`}
            >
              {item.titulo}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
