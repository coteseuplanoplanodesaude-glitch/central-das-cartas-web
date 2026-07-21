/**
 * Badge com ícone (emoji) em gradiente suave — mesmo padrão visual do Cote
 * Seu Plano (lá era uma função interna em page.tsx; aqui já nasce como
 * componente compartilhado, para reaproveitar em home, /servicos e onde
 * mais precisar, em vez de duplicar o mesmo JSX).
 *
 * Emoji em vez de ícone SVG (ex.: lucide-react) pelo mesmo motivo documentado
 * no Cote Seu Plano: instalar pacote extra neste ambiente sandboxed com
 * OneDrive já se mostrou frágil (ver ROADMAP.md), e emoji não exige nenhuma
 * dependência nova.
 */
export default function IconeBadge({
  icone,
  tamanho = "h-9 w-9",
  textoTamanho = "text-lg",
}: {
  icone: string;
  tamanho?: string;
  textoTamanho?: string;
}) {
  return (
    <span
      className={`flex ${tamanho} shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary-light/15 to-accent/10 shadow-sm ring-1 ring-primary-light/10 ${textoTamanho}`}
      aria-hidden="true"
    >
      {icone}
    </span>
  );
}
