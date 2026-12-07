import type { Metadata } from "next";
import { Icon } from "../icons";

export const metadata: Metadata = { title: "Recursos" };

export default function Resources() {
  return (
    <div className="reference-page">
      <h1>Recursos de acessibilidade</h1>
      <p className="page-description">Consulte exemplos e atalhos enquanto pratica.</p>

      <section aria-labelledby="example-title" className="reference-section">
        <h2 id="example-title">Estrutura do conteúdo principal</h2>
        <p>O elemento <code>&lt;main&gt;</code> identifica a região principal de uma página para tecnologias assistivas.</p>
        <div className="examples">
          <div><h3>Elemento genérico</h3><pre><code>{"<div>\n  <h1>Acervo digital</h1>\n</div>"}</code></pre></div>
          <div><h3>Região principal identificada</h3><pre><code>{"<main>\n  <h1>Acervo digital</h1>\n</main>"}</code></pre></div>
        </div>
      </section>

      <section aria-labelledby="shortcuts-title" className="reference-section">
        <h2 id="shortcuts-title">Atalhos de teclado</h2>
        <dl className="shortcut-list">
          <div><dt><kbd>Tab</kbd></dt><dd>Avança para o próximo controle.</dd></div>
          <div><dt><kbd>Shift</kbd> + <kbd>Tab</kbd></dt><dd>Volta para o controle anterior.</dd></div>
          <div><dt><kbd>Enter</kbd> ou <kbd>Espaço</kbd></dt><dd>Ativa um botão que está em foco.</dd></div>
        </dl>
      </section>

      <section aria-labelledby="guides-title" className="reference-section">
        <h2 id="guides-title">Guias do W3C</h2>
        <ul className="reference-links">
          <li><a href="https://www.w3.org/TR/WCAG22/">Diretrizes de acessibilidade WCAG 2.2 <Icon name="external" size={17} /></a></li>
          <li><a href="https://www.w3.org/WAI/ARIA/apg/practices/landmark-regions/">Regiões semânticas de uma página <Icon name="external" size={17} /></a></li>
        </ul>
      </section>
    </div>
  );
}
