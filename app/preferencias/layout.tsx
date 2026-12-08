import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = { title: "Preferências de acessibilidade" };

export default function PreferencesLayout({ children }: { children: ReactNode }) {
  return children;
}
