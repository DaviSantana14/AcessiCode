"use client";

import Link from "next/link";
import { Icon } from "../icons";
import { lessons, tracks } from "../lessons";
import { useDemo } from "../platform";

const sampleStudents = [
  { name: "Ana Ribeiro", progress: [100, 50, 0, 50, 0] },
  { name: "Caio Alves", progress: [50, 50, 50, 0, 50] },
  { name: "Lia Santos", progress: [100, 50, 50, 50, 50] },
];

export default function Overview() {
  const { demo, ready } = useDemo();
  const progress = tracks.map(({ id }) => {
    const course = lessons.filter((lesson) => lesson.track === id);
    return Math.round(100 * course.filter((lesson) => demo.completed.includes(lesson.id)).length / course.length);
  });
  const issues = lessons.flatMap((lesson) => lesson.rules)
    .map((rule) => ({ ...rule, count: demo.issues[rule.id] ?? 0 }))
    .filter(({ count }) => count > 0)
    .sort((a, b) => b.count - a.count);

  return (
    <div className="reference-page">
      <Link href="/" className="back-link"><Icon name="back" size={17} /> Voltar às trilhas</Link>
      <h1>Área docente</h1>
      <p className="page-description">Acompanhe o progresso da turma e as verificações deste navegador.</p>
      {!ready ? <p className="demo-card" role="status">Carregando dados.</p> : demo.role !== "educador" ? (
        <div className="demo-card"><Link className="button primary" href="/acesso?perfil=educador">Escolher perfil de educador</Link></div>
      ) : (
        <>
          <section aria-labelledby="classes-title" className="reference-section">
            <h2 id="classes-title">Turmas</h2>
            <div className="class-list">
              {demo.className && demo.classCode ? (
                <article className="class-card">
                  <h3>{demo.className}</h3>
                  <p>Código: <strong>{demo.classCode}</strong></p>
                </article>
              ) : null}
              <article className="class-card">
                <h3>Turma A</h3>
                <p>Código: <strong>TURMA-A</strong></p>
              </article>
              <article className="class-card">
                <h3>Turma B</h3>
                <p>Código: <strong>TURMA-B</strong></p>
              </article>
            </div>
          </section>
          <section aria-labelledby="students-title" className="reference-section">
            <h2 id="students-title">Progresso nas trilhas</h2>
            <div className="student-table-wrap" role="region" aria-label="Tabela de progresso nas trilhas" tabIndex={0}>
              <table className="student-table">
                <caption className="sr-only">Percentual concluído por estudante e trilha</caption>
                <thead><tr><th scope="col">Estudante</th>{tracks.map(({ id, title }) => <th scope="col" key={id}>{title}</th>)}</tr></thead>
                <tbody>{[...sampleStudents, { name: demo.studentName, progress }].map(({ name, progress: values }, index) => (
                  <tr key={index}><th scope="row">{name}{index === sampleStudents.length ? <small>Neste navegador</small> : null}</th>
                    {values.map((value, column) => <td key={tracks[column].id}>{value}%</td>)}
                  </tr>
                ))}</tbody>
              </table>
            </div>
          </section>
          <section aria-labelledby="patterns-title" className="reference-section">
            <h2 id="patterns-title">Erros mais frequentes</h2>
            <p>{demo.checks} {demo.checks === 1 ? "verificação registrada" : "verificações registradas"} neste navegador.</p>
            {issues.length ? <ol className="error-list">{issues.map((item) => (
              <li key={item.id}>{item.issue} <strong>{item.count} {item.count === 1 ? "ocorrência" : "ocorrências"}</strong></li>
            ))}</ol> : <p>As barreiras encontradas no Playground vão aparecer aqui.</p>}
          </section>
        </>
      )}
    </div>
  );
}
