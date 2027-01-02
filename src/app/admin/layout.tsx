import type { Metadata } from "next";

// Painéis internos não são páginas de aquisição. Além do disallow em
// robots.ts, este metadado evita indexação caso um crawler alcance uma URL
// administrativa por outro caminho.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return children;
}
