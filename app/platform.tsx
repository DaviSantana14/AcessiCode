"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useState, type ReactNode } from "react";
import { Icon } from "./icons";
import type { TrackId } from "./lessons";

export const Session = createContext<{
  contrast: boolean;
  completed: TrackId[];
  complete: (id: TrackId) => void;
}>({ contrast: false, completed: [], complete: () => {} });

const navigation = [
  { href: "/", label: "Trilhas" },
  { href: "/playground", label: "Playground" },
  { href: "/recursos", label: "Recursos" },
];

export function Platform({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [contrast, setContrast] = useState(false);
  const [completed, setCompleted] = useState<TrackId[]>([]);

  function complete(id: TrackId) {
    setCompleted((previous) => previous.includes(id) ? previous : [...previous, id]);
  }

  return (
    <Session value={{ contrast, completed, complete }}>
      <div className="platform" data-contrast={contrast}>
        <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
        <header className="site-header">
          <div className="container header-inner">
            <Link className="brand" href="/" aria-label="AcessiCode, início">
              <span className="brand-symbol"><Icon name="code" size={22} /></span>
              AcessiCode
            </Link>
            <nav className="main-nav" aria-label="Principal">
              {navigation.map(({ href, label }) => (
                <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>{label}</Link>
              ))}
            </nav>
            <button type="button" className="contrast-button" aria-pressed={contrast} onClick={() => setContrast(!contrast)}>
              <Icon name="contrast" size={19} /> Alto contraste
            </button>
          </div>
        </header>
        <main id="conteudo" className="container main-content" tabIndex={-1}>{children}</main>
        <footer className="site-footer">
          <div className="container footer-inner">
            <strong>AcessiCode</strong>
            <Link href="/educador" aria-current={pathname === "/educador" ? "page" : undefined}>Área docente <Icon name="arrow" size={16} /></Link>
          </div>
        </footer>
      </div>
    </Session>
  );
}
