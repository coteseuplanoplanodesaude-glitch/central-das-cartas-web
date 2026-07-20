import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // Paleta escolhida (20/07/2026): azul elétrico + ciano, gradiente
        // navy -> azul vibrante -> ciano. Evita o "azul genérico" de
        // fintech (pesquisa de tendências 2026) usando o degradê como
        // elemento estrutural, não só detalhe.
        primary: {
          DEFAULT: "#0B1F3A", // navy profundo — base escura, texto, header
          light: "#1D4ED8", // azul vibrante — meio do gradiente, CTAs
          dark: "#061224",
        },
        accent: {
          DEFAULT: "#06B6D4", // ciano — destaque, hover, ícones
          light: "#22D3EE",
          dark: "#0891B2",
        },
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #0B1F3A 0%, #1D4ED8 55%, #06B6D4 100%)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
