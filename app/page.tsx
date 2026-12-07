"use client";

import Link from "next/link";
import { useContext } from "react";
import { Icon } from "./icons";
import { lessons, tracks } from "./lessons";
import { Session } from "./platform";

const regions = [
  { line: "01", tag: "header", name: "Cabeçalho" },
  { line: "02", tag: "main", name: "Conteúdo principal" },
  { line: "03", tag: "footer", name: "Rodapé" },
];

function PageMap() {
  return (
    <figure className="page-map">
      <figcaption><Icon name="layout" size={18} /> Mapa semântico de uma página</figcaption>
      <dl>
        {regions.map(({ line, tag, name }) => (
          <div className={`map-row map-${tag}`} key={tag}>
            <dt><span aria-hidden="true">{line}</span><code>{`<${tag}>`}</code></dt>
            <dd>{name}</dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}

export default function Home() {
  const { completed } = useContext(Session);
  const total = tracks.reduce((sum, track) => sum + track.total, 0);
  const done = tracks.reduce((sum, track) => sum + track.sampleDone, completed.length);
  const current = tracks.find((track) => !completed.includes(track.id)) ?? tracks[0];
  const lesson = lessons[current.id];

  return (
    <div className="dashboard">
      <div className="dashboard-intro">
        <div>
          <h1>Trilhas de aprendizagem</h1>
          <p>Aprenda a criar interfaces web acessíveis, uma lição de cada vez.</p>
        </div>
        <div className="overall-progress">
          <div className="progress-caption"><strong>Seu progresso</strong><span>{done} de {total} lições</span></div>
          <progress value={done} max={total} aria-label="Lições concluídas no total" />
        </div>
      </div>

      <section className="resume-lesson" aria-labelledby="resume-title">
        <div className="resume-copy">
          <p className="resume-label"><Icon name="bookmark" size={18} /> {completed.length === tracks.length ? "Revise uma lição" : "Continue de onde parou"}</p>
          <h2 id="resume-title">{lesson.title}</h2>
          <p className="lesson-meta">{current.title}<span aria-hidden="true" />Lição {lesson.number} de {current.total}</p>
          <p className="resume-description">{lesson.description}</p>
          <div className="resume-actions">
            <Link className="button primary" href={`/playground?trilha=${current.id}`}>
              <Icon name="play" size={16} /> {completed.length === tracks.length ? "Revisar lição" : "Continuar lição"}
            </Link>
            <span className="lesson-time"><Icon name="clock" size={18} /> {lesson.time} min</span>
          </div>
        </div>
        {current.id === "html" ? <PageMap /> : (
          <figure className="page-map next-example">
            <figcaption><Icon name={current.icon} size={18} /> HTML do exercício</figcaption>
            <pre><code>{lesson.starter}</code></pre>
          </figure>
        )}
      </section>

      <section className="track-section" aria-labelledby="tracks-title">
        <div className="section-heading"><h2 id="tracks-title">Todas as trilhas</h2><span>{tracks.length} trilhas</span></div>
        <ul className="track-list">
          {tracks.map((track) => {
            const count = track.sampleDone + Number(completed.includes(track.id));
            return (
              <li key={track.id}>
                <Link className="track-row" href={`/playground?trilha=${track.id}`}>
                  <span className={`track-icon ${track.id}`}><Icon name={track.icon} size={23} /></span>
                  <span className="track-copy"><strong>{track.title}</strong><span>{track.description}</span></span>
                  <span className="track-progress">
                    <span>{count} de {track.total} lições <span className="sr-only">concluídas</span></span>
                    <progress value={count} max={track.total} aria-hidden="true" />
                  </span>
                  <span className="track-arrow"><Icon name="arrow" size={19} /></span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
