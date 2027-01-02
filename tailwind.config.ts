import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // Redesign premium (10/08/2026, referência visual aprovada pelo
        // cliente — Opção 1 "Premium Dark / Patrimônio Luxo" do mockup):
        // substitui as duas decisões anteriores registradas abaixo (azul
        // elétrico+ciano de 20/07, e o hero "Marketplace Moderno" roxo de
        // 09/08) por navy+dourado — motivo novo e explícito: mockup de
        // referência específico enviado pelo cliente nesta rodada, com
        // pedido também explícito de não repetir a identidade azul do Cote
        // Seu Plano (que também usa accent azul agora). Navy continua como
        // base (já era #0B1F3A, mantido), ciano/roxo saem, dourado entra.
        primary: {
          DEFAULT: "#0B1F3A", // navy profundo — mantido, já era a base certa
          light: "#152238", // grafite/navy — antes azul vibrante #1D4ED8
          dark: "#061224",
        },
        accent: {
          DEFAULT: "#D4AF37", // dourado — antes ciano #06B6D4
          light: "#E8CD7A",
          dark: "#A9821F",
        },
        deep: "#050B14", // fundo mais profundo do hero (abaixo do navy)
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #0B1F3A 0%, #152238 55%, #A9821F 100%)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
