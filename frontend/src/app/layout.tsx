import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Coletivo Quebra Mundo",
  description:
    "Site institucional e agenda em cartaz do Coletivo Quebra Mundo — Espetáculos, Sessões, Integrantes e Projetos Culturais.",
  openGraph: {
    title: "Coletivo Quebra Mundo",
    description:
      "O teatro como ferramenta de transformação. Acompanhe o repertório de Espetáculos, a agenda de Sessões e os Projetos Culturais do Coletivo Quebra Mundo.",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
