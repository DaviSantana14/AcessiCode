"use client";

import Link from "next/link";
import { Icon } from "./icons";
import { lessons, lessonUrl, tracks } from "./lessons";
import { studyTime } from "./demo-state";
import { useDemo } from "./platform";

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
  const { demo } = useDemo();
  const { completed, currentLesson, studySeconds } = demo;
  const done = completed.length;
  const lesson = lessons.find(({ id }) => id === currentLesson && !completed.includes(id))
    ?? lessons.find(({ id }) => !completed.includes(id)) ?? lessons[0];
  const current = tracks.find(({ id }) => id === lesson.track) ?? tracks[0];
  const currentCourse = lessons.filter((item) => item.track === lesson.track);
  const finished = done === lessons.length;

  return (
    <div className="dashboard">
      <div className="dashboard-intro">
        <div>
          <h1>Trilhas de aprendizagem</h1>
          <p>Aprenda a criar interfaces web acessíveis, uma lição de cada vez.</p>
        </div>
        <div className="overall-progress">
          <div className="progress-caption"><strong>Seu progresso</strong><span>{done} de {lessons.length} lições</span></div>
          <progress value={done} max={lessons.length} aria-label="Lições concluídas no total" />
          <p className="study-time">Tempo de estudo {studyTime(studySeconds)}</p>
          {demo.knowledgeLevel !== "Não definido" ? <p className="level-status">Nível de conhecimento <strong>{demo.knowledgeLevel}</strong></p> : null}
        </div>
      </div>

      {demo.role === "estudante" && demo.feedback.local?.length > 0 && (
        <section className="student-messages" aria-labelledby="messages-title">
          <h2 id="messages-title">Feedback docente</h2>
          {demo.feedback.local.map(({ lessonId, message }, index) => {
            const exercise = lessons.find((item) => item.id === lessonId);
            return (
              <article key={index}>
                {exercise ? <Link href={lessonUrl(exercise)}>{exercise.title}</Link> : <strong>Orientação geral</strong>}
                <p>{message}</p>
              </article>
            );
          })}
        </section>
      )}

      <section className="resume-lesson" aria-labelledby="resume-title">
        <div className="resume-copy">
          <p className="resume-label"><Icon name="bookmark" size={18} /> {finished ? "Revise uma lição" : done || currentLesson ? "Continue de onde parou" : "Sua primeira lição"}</p>
          <h2 id="resume-title">{lesson.title}</h2>
          <p className="lesson-meta">{current.title} <span aria-hidden="true" /> Lição {currentCourse.indexOf(lesson) + 1} de {currentCourse.length}</p>
          <p className="resume-description">{lesson.description}</p>
          <div className="resume-actions">
            <Link className="button primary" href={lessonUrl(lesson)}>
              <Icon name="play" size={16} /> {finished ? "Revisar lição" : done || currentLesson ? "Continuar lição" : "Começar lição"}
            </Link>
            <span className="lesson-time"><Icon name="clock" size={18} /> {lesson.time} min</span>
          </div>
        </div>
        {lesson.id === "estrutura" ? <PageMap /> : (
          <figure className="page-map next-example">
            <figcaption><Icon name={current.icon} size={18} /> HTML do exercício</figcaption>
            <pre><code>{lesson.starter}</code></pre>
          </figure>
        )}
      </section>

      <section className="track-section" aria-labelledby="tracks-title">
        <div className="section-heading"><h2 id="tracks-title">Todas as trilhas</h2><Link href={lessonUrl(lesson) + "&modo=leitor"}>Abrir simulador</Link></div>
        <ul className="track-list">
          {tracks.map((track) => {
            const course = lessons.filter((item) => item.track === track.id);
            const count = course.filter((item) => completed.includes(item.id)).length;
            return (
              <li key={track.id}>
                <Link className="track-row" href={`/trilhas/${track.id}`}>
                  <span className={`track-icon ${track.id}`}><Icon name={track.icon} size={23} /></span>
                  <span className="track-copy">
                    <strong>{track.title}</strong>
                    <span>{track.description}</span>
                    <span className="track-details">{track.lessonsCount} lições <span aria-hidden="true">•</span> {track.duration}</span>
                  </span>
                  <span className="track-progress">
                    <span>{count} de {course.length} lições <span className="sr-only">concluídas</span></span>
                    <progress value={count} max={course.length} aria-hidden="true" />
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
