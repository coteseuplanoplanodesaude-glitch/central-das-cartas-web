// Acordeão de FAQ (29/07/2026, replicado do Cote Seu Plano) — usa
// <details>/<summary> nativos do HTML em vez de um accordion controlado por
// JS. Motivo: com <details>, a resposta já existe no DOM na primeira
// renderização (bom para SEO/crawler e para quem navega sem JS carregado
// ainda), e o navegador cuida de abrir/fechar sem precisar de estado React
// nem de hidratação extra — menos JS enviado ao cliente, o que ajuda o tempo
// de carregamento em mobile (KPI de performance do site).
export default function FaqAccordion({
  itens,
}: {
  itens: { pergunta: string; resposta: string }[];
}) {
  return (
    <div className="mt-6 divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white">
      {itens.map((item, i) => (
        <details key={item.pergunta} className="group p-6 open:bg-slate-50" open={i === 0}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-primary marker:content-none">
            <span>{item.pergunta}</span>
            <span
              aria-hidden="true"
              className="flex h-6 w-6 flex-none items-center justify-center rounded-full border border-primary/30 text-sm text-primary transition-transform duration-150 group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="mt-3 text-slate-600">{item.resposta}</p>
        </details>
      ))}
    </div>
  );
}
