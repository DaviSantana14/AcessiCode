import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Platform } from "./platform";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "AcessiCode — Trilhas de aprendizagem", template: "%s | AcessiCode" },
  description: "Pratique desenvolvimento web acessível com lições interativas.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body><Platform>{children}</Platform></body>
    </html>
  );
}
