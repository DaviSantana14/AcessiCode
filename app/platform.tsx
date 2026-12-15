"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";
import { Icon } from "./icons";
import { initialDemo, readDemo, writeDemo, type Demo } from "./demo-state";

const Session = createContext({
  demo: initialDemo,
  ready: false,
  setDemo: (() => {}) as Dispatch<SetStateAction<Demo>>,
});

export const useDemo = () => useContext(Session);

const navigation = [
  { href: "/", label: "Trilhas" },
  { href: "/playground", label: "Playground" },
  { href: "/recursos", label: "Recursos" },
];

export function Platform({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [demo, setDemo] = useState(initialDemo);
  const [ready, setReady] = useState(false);
  const { contrast, detailed } = demo.preferences;

  useEffect(() => {
    setDemo(readDemo());
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) writeDemo(demo);
  }, [demo, ready]);
  useEffect(() => {
    if (ready && !demo.role && pathname !== "/acesso") {
      router.replace("/acesso");
    }
  }, [ready, demo.role, pathname, router]);

  return (
    <Session value={{ demo, ready, setDemo }}>
      <div className="platform" data-contrast={contrast} data-detailed={detailed}>
        <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
        <header className="site-header">
          <div className="container header-inner">
            <Link className="brand" href="/" aria-label="AcessiCode, início">
              <span className="brand-symbol"><Icon name="code" size={22} /></span>
              AcessiCode
            </Link>
            <nav className="main-nav" aria-label="Principal">
              {navigation.map(({ href, label }) => (
                <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}
                  data-active={href === "/" && pathname.startsWith("/trilhas/") ? "true" : undefined}>{label}</Link>
              ))}
            </nav>
            <div className="header-actions">
              <button type="button" className="contrast-button" aria-pressed={contrast}
                onClick={() => setDemo((state) => ({ ...state, preferences: { ...state.preferences, contrast: !state.preferences.contrast } }))}>
                <Icon name="contrast" size={19} /> Alto contraste
              </button>
              <button type="button" className="contrast-button reading-button" aria-pressed={detailed}
                onClick={() => setDemo((state) => ({ ...state, preferences: { ...state.preferences, detailed: !state.preferences.detailed } }))}>
                <Icon name="aria" size={18} /> Leitor de tela
              </button>
              <Link href={demo.role ? "/conta" : "/acesso"} className="header-link"
                aria-label={demo.role ? "Minha conta" : "Entrar"}
                aria-current={pathname === "/conta" || pathname === "/acesso" ? "page" : undefined}>
                {demo.role ? <Icon name="user" size={21} /> : "Entrar"}
              </Link>
            </div>
          </div>
        </header>
        <main id="conteudo" className="container main-content" tabIndex={-1}>
          {detailed ? <p className="assistive-guide">Use Tab para percorrer os controles, Shift + Tab para voltar e Enter para ativar um link.</p> : null}
          {children}
        </main>
        <footer className="site-footer">
          <div className="container footer-inner">
            <strong>AcessiCode</strong>
            <div className="footer-links">
              <Link href="/preferencias" aria-current={pathname === "/preferencias" ? "page" : undefined}>Acessibilidade</Link>
              <Link href="/privacidade" aria-current={pathname === "/privacidade" ? "page" : undefined}>Privacidade</Link>
              <Link href="/educador" aria-current={pathname === "/educador" ? "page" : undefined}>Área docente <Icon name="arrow" size={16} /></Link>
            </div>
          </div>
        </footer>
      </div>
    </Session>
  );
}
