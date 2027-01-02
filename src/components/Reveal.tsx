import { ReactNode } from "react";

// O conteúdo é renderizado visível já no HTML. A versão anterior dependia de
// JavaScript para retirar opacity-0, ocultando seções para quem navega sem JS
// e para leitores que analisam o HTML antes da hidratação.
export default function Reveal({ children }: { children: ReactNode }) {
  return <div>{children}</div>;
}
