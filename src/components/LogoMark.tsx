// Marca da Central das Cartas: duas cartas sobrepostas (metáfora direta do
// marketplace de "cartas") com um selo de verificação — reforça curadoria/
// segurança, um dos diferenciais centrais do produto. Gradiente = paleta
// escolhida (navy -> dourado). SVG vetorial: nítido em qualquer
// tamanho, usado tanto no header quanto no favicon (src/app/icon.svg).
export default function LogoMark({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Central das Cartas">
      <defs>
        <linearGradient id="cc-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0B1F3A" />
          <stop offset="0.55" stopColor="#D4AF37" />
          <stop offset="1" stopColor="#E8CD7A" />
        </linearGradient>
      </defs>
      <rect
        x="16" y="7" width="34" height="24" rx="5"
        fill="#0B1F3A" opacity="0.3"
        transform="rotate(-11 33 19)"
      />
      <rect x="8" y="18" width="42" height="28" rx="6" fill="url(#cc-grad)" />
      <rect x="8" y="24" width="42" height="5.5" fill="#FFFFFF" opacity="0.16" />
      <circle cx="43" cy="39" r="8" fill="#FFFFFF" />
      <path
        d="M39.5 39l2.3 2.3 4.7-4.7"
        stroke="#0B1F3A" strokeWidth="2.4"
        strokeLinecap="round" strokeLinejoin="round" fill="none"
      />
    </svg>
  );
}
