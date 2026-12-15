"use client";

import Link from "next/link";
import { Icon } from "../../icons";
import { lessons, lessonUrl, tracks } from "../../lessons";
import { useDemo } from "../../platform";

export function Course({ track }: { track: (typeof tracks)[number] }) {
  const { demo } = useDemo();
  const course = lessons.filter(({ track: id }) => id === track.id);
  const completed = course.filter(({ id }) => demo.completed.includes(id)).length;

  return (
    <div className="reference-page">
      <Link href="/" className="back-link"><Icon name="back" size={17} /> Voltar às trilhas</Link>
      <h1>{track.title}</h1>
      <p className="page-description">{track.description}</p>
      <dl className="track-summary">
        <div><dt>Duração</dt><dd>{track.lessonsCount} lições ({track.duration})</dd></div>
        <div><dt>Principais tópicos</dt><dd>{track.topics}</dd></div>
      </dl>
      <section className="reference-section" aria-labelledby="course-title">
        <div className="section-heading"><h2 id="course-title">Lições</h2><span>{completed} de {course.length} concluídas</span></div>
        <ol className="course-list">
          {course.map((lesson, index) => (
            <li key={lesson.id}><Link className="course-row" href={lessonUrl(lesson)}>
              <span className="course-number">{index + 1}</span>
              <span><strong>{lesson.title}</strong><span>{lesson.description}</span></span>
              <span>{demo.completed.includes(lesson.id) ? "Concluída" : `${lesson.time} min`}</span>
              <Icon name="arrow" size={19} />
            </Link></li>
          ))}
        </ol>
      </section>
    </div>
  );
}
