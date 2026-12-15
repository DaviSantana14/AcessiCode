"use client";

import Link from "next/link";
import { useState } from "react";
import { lessons, lessonUrl, tracks, type TrackId } from "../lessons";
import { Icon } from "../icons";

export function Library({ topic }: { topic: TrackId | "todos" }) {
  const [filter, setFilter] = useState(topic);
  const shown = lessons.filter((lesson) => filter === "todos" || lesson.track === filter);

  return (
    <div className="reference-page">
      <h1>Recursos de acessibilidade</h1>
      <p className="page-description">Consulte exemplos de código, referências da WCAG e atalhos de teclado.</p>
      <div className="filter-bar">
        <label htmlFor="resource-theme">Filtrar por tema</label>
        <select id="resource-theme" value={filter} onChange={(event) => {
          const selected = tracks.find(({ id }) => id === event.target.value);
          setFilter(selected?.id ?? "todos");
        }}>
          <option value="todos">Todos os temas</option>
          {tracks.map(({ id, title }) => <option value={id} key={id}>{title}</option>)}
        </select>
        <span role="status">{shown.length} exemplos</span>
      </div>
      {shown.map((lesson) => (
        <section className="reference-section" key={lesson.id} id={lesson.id} aria-labelledby={`ref-${lesson.id}`}>
          <h2 id={`ref-${lesson.id}`}>{lesson.title}</h2>
          <p>{lesson.description}</p>
          <div className="examples">
            <div><h3>Antes da correção</h3><pre><code>{lesson.example[0]}</code></pre></div>
            <div><h3>Com a correção</h3><pre><code>{lesson.example[1]}</code></pre></div>
          </div>
          <div className="reference-actions">
            <Link href={lessonUrl(lesson)}>Praticar no Playground <Icon name="arrow" size={16} /></Link>
            <a href={`https://www.w3.org/TR/WCAG22/#${lesson.rules[0].reference}`}>WCAG {lesson.rules[0].criterion} <Icon name="external" size={16} /></a>
          </div>
        </section>
      ))}
      <section aria-labelledby="shortcuts-title" className="reference-section">
        <h2 id="shortcuts-title">Atalhos de teclado</h2>
        <dl className="shortcut-list">
          <div><dt><kbd>Tab</kbd></dt><dd>Avança para o próximo controle.</dd></div>
          <div><dt><kbd>Shift</kbd> + <kbd>Tab</kbd></dt><dd>Volta para o controle anterior.</dd></div>
          <div><dt><kbd>Enter</kbd> ou <kbd>Espaço</kbd></dt><dd>Ativa um botão em foco.</dd></div>
          <div><dt><kbd>Esc</kbd></dt><dd>Interrompe a leitura e move o foco para a prévia no Playground.</dd></div>
        </dl>
      </section>
      <section aria-labelledby="guides-title" className="reference-section">
        <h2 id="guides-title">Guias de referência</h2>
        <ul className="reference-links">
          <li><a href="https://www.w3.org/TR/WCAG22/">Diretrizes de acessibilidade WCAG 2.2 <Icon name="external" size={17} /></a></li>
          <li><a href="https://www.w3.org/WAI/ARIA/apg/practices/landmark-regions/">Regiões semânticas de uma página <Icon name="external" size={17} /></a></li>
          <li><a href="https://www.w3.org/TR/coga-usable/">Linguagem clara e orientações de uso <Icon name="external" size={17} /></a></li>
          <li><a href="https://design.ncsu.edu/research/center-for-universal-design/">Princípios do Design Universal <Icon name="external" size={17} /></a></li>
        </ul>
      </section>
    </div>
  );
}
