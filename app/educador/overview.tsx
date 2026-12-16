"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Icon } from "../icons";
import type { FailedAttempt } from "../demo-state";
import { lessons, tracks, type Lesson } from "../lessons";
import { useDemo } from "../platform";

type Student = {
  id: string;
  name: string;
  progress: number[];
  checks: number;
  failedChecks: number;
  errors: { lessonId: string; count: number; completed: boolean; lastPassed?: boolean }[];
};

const sampleStudents: Student[] = [
  {
    id: "ana", name: "Ana Ribeiro", progress: [100, 50, 0, 50, 0], checks: 18, failedChecks: 4,
    errors: [
      { lessonId: "estado", count: 2, completed: false },
      { lessonId: "rotulo", count: 1, completed: true },
      { lessonId: "campo-obrigatorio", count: 1, completed: true },
    ],
  },
  {
    id: "caio", name: "Caio Alves", progress: [50, 50, 50, 0, 50], checks: 20, failedChecks: 7,
    errors: [
      { lessonId: "imagem-alternativa", count: 3, completed: false },
      { lessonId: "ordem", count: 2, completed: true },
      { lessonId: "tabs", count: 2, completed: false },
    ],
  },
  {
    id: "lia", name: "Lia Santos", progress: [100, 50, 50, 50, 50], checks: 22, failedChecks: 2,
    errors: [
      { lessonId: "indicador", count: 1, completed: false },
      { lessonId: "estrutura", count: 1, completed: true },
    ],
  },
];

function AttemptDetails({ lesson, attempt, sample }: {
  lesson: Lesson;
  attempt?: FailedAttempt;
  sample: boolean;
}) {
  const code = sample ? lesson.css ?? lesson.starter : attempt?.code;
  const rules = lesson.rules.filter((rule) => !attempt || attempt.ruleIds.includes(rule.id));
  const lines = code?.split("\n") ?? [];
  const match = lines.findIndex((line) => rules.some((rule) => rule.target.test(line)));
  const [expanded, setExpanded] = useState(false);
  const language = lesson.css ? "CSS" : "HTML";
  return (
    <div className="attempt-details">
      {rules.map((rule) => <p key={rule.id}>{rule.issue}</p>)}
      {code === undefined ? (
        <small>O código desta tentativa antiga não foi registrado.</small>
      ) : !code.trim() ? (
        <p>O estudante verificou o editor {language} vazio.</p>
      ) : (
        <>
          <strong>{sample ? "Exemplo simulado" : "Última tentativa com erro"} · {language}</strong>
          <pre aria-label={`Código ${language} da tentativa`} tabIndex={0}>
            {lines.map((line, index) => {
              if (!expanded && match >= 0 && index !== match) return null;
              return (
                <span key={index} className={index === match ? "related-line" : undefined}>
                  <span className="attempt-number">{index + 1}</span>
                  <code>{line}</code>
                </span>
              );
            })}
          </pre>
          {match >= 0 && lines.length > 1 && (
            <button type="button" className="text-button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
              {expanded ? "Mostrar só a linha relacionada" : "Ver código completo"}
            </button>
          )}
        </>
      )}
      <p><strong>O que a questão pede</strong> — {lesson.instruction}</p>
    </div>
  );
}

function StudentReview({ student }: { student: Student }) {
  const { demo, setDemo } = useDemo();
  const dialog = useRef<HTMLDialogElement>(null);
  const comment = useRef<HTMLTextAreaElement>(null);
  const [message, setMessage] = useState("");
  const [lessonId, setLessonId] = useState("");
  const [saved, setSaved] = useState(false);
  const history = demo.feedback[student.id] ?? [];
  const errors = student.errors.flatMap((error) => {
    const lesson = lessons.find((item) => item.id === error.lessonId);
    if (!lesson) return [];
    let status = error.completed ? "Lição concluída" : "Em aberto";
    if (error.lastPassed === true) status = "Corrigida";
    if (error.lastPassed === false) status = "Erro na última tentativa";
    return [{ lesson, count: error.count, status }];
  });

  return (
    <>
      <button type="button" className="text-button" aria-haspopup="dialog"
        aria-label={errors.length ? `${errors.length} ${errors.length === 1 ? "questão" : "questões"} com erro. Dar feedback a ${student.name}` : `Dar feedback a ${student.name}`}
        onClick={() => { setSaved(false); dialog.current?.showModal(); }}>
        {errors.length ? `${errors.length} ${errors.length === 1 ? "questão" : "questões"}` : "Dar feedback"}
      </button>
      <dialog className="confirm-dialog student-review" ref={dialog} aria-labelledby={`review-${student.id}`}>
        <div className="section-heading">
          <h2 id={`review-${student.id}`}>{student.name}</h2>
          <button type="button" className="text-button" onClick={() => dialog.current?.close()}>Fechar</button>
        </div>
        <h3>Questões com erro</h3>
        {errors.length ? (
          <ul className="review-errors">
            {errors.map(({ lesson, count, status }) => (
              <li key={lesson.id}>
                <strong>{lesson.title}</strong>
                <small>{count} {count === 1 ? "erro" : "erros"} · {status}</small>
                <AttemptDetails lesson={lesson} sample={student.id !== "local"}
                  attempt={student.id === "local" ? demo.lastFailedAttempts[lesson.id] : undefined} />
                <button type="button" className="text-button" onClick={() => {
                  setLessonId(lesson.id);
                  setSaved(false);
                  comment.current?.focus();
                }}>Comentar esta questão</button>
              </li>
            ))}
          </ul>
        ) : <p>Nenhum erro registrado.</p>}
        <form onSubmit={(event) => {
          event.preventDefault();
          if (!message.trim()) return;
          const entry = { lessonId, message: message.trim() };
          setDemo((state) => ({
            ...state,
            feedback: { ...state.feedback, [student.id]: [entry, ...(state.feedback[student.id] ?? [])] },
          }));
          setMessage("");
          setSaved(true);
        }}>
          <label>Feedback sobre
            <select value={lessonId} onChange={(event) => { setLessonId(event.target.value); setSaved(false); }}>
              <option value="">Desempenho geral</option>
              {errors.map(({ lesson }) => <option key={lesson.id} value={lesson.id}>{lesson.title}</option>)}
            </select>
          </label>
          <label>Orientação para {student.name}
            <textarea ref={comment} rows={3} required maxLength={1000} value={message}
              onChange={(event) => { setMessage(event.target.value); setSaved(false); }} />
          </label>
          <small>{student.id === "local" ? "O estudante verá o comentário em Trilhas neste navegador." : "Perfil fictício. O comentário fica salvo nesta demonstração."}</small>
          <button className="button primary" type="submit" disabled={!message.trim()}>Salvar feedback</button>
          <span role="status">{saved ? "Feedback salvo." : ""}</span>
        </form>
        {history.length > 0 && <h3>Feedback anterior</h3>}
        {history.map((entry, index) => (
          <article key={index}>
            <strong>{lessons.find((item) => item.id === entry.lessonId)?.title ?? "Desempenho geral"}</strong>
            <p>{entry.message}</p>
          </article>
        ))}
      </dialog>
    </>
  );
}

export default function Overview() {
  const { demo, ready } = useDemo();
  const [selectedClass, setSelectedClass] = useState<{ name: string; code: string } | null>(null);
  const issues = lessons.flatMap((lesson) => lesson.rules)
    .map((rule) => ({ ...rule, count: demo.issues[rule.id] ?? 0 }))
    .filter(({ count }) => count > 0)
    .sort((a, b) => b.count - a.count);

  return (
    <div className="reference-page teacher-page">
      <Link href="/" className="back-link"><Icon name="back" size={17} /> Voltar às trilhas</Link>
      <h1>Área docente</h1>
      <p className="page-description">Consulte os erros por estudante e deixe uma orientação para a próxima tentativa.</p>
      {!ready ? <p className="demo-card" role="status">Carregando dados.</p> : demo.role !== "educador" ? (
        <div className="demo-card"><Link className="button primary" href="/acesso?perfil=educador">Escolher perfil de educador</Link></div>
      ) : (
        <>
          <section aria-labelledby="classes-title" className="reference-section">
            <h2 id="classes-title">Turmas</h2>
            <div className="class-list">
              <article className="class-card">
                <h3>Turma A</h3>
                <p>Código: <strong>TURMA-A</strong></p>
                <button type="button" className="button primary" onClick={() => setSelectedClass({ name: "Turma A", code: "TURMA-A" })}>
                  Entrar na turma
                </button>
              </article>
              <article className="class-card">
                <h3>Turma B</h3>
                <p>Código: <strong>TURMA-B</strong></p>
                <button type="button" className="button primary" onClick={() => setSelectedClass({ name: "Turma B", code: "TURMA-B" })}>
                  Entrar na turma
                </button>
              </article>
            </div>
          </section>
          {selectedClass ? (
            <section aria-labelledby="selected-class-title" className="selected-class">
              <div>
                <p className="concept-label">Turma selecionada</p>
                <h2 id="selected-class-title">{selectedClass.name}</h2>
                <p>Código: <strong>{selectedClass.code}</strong></p>
              </div>
              <button type="button" className="button secondary" onClick={() => setSelectedClass(null)}>
                Voltar às turmas
              </button>
            </section>
          ) : null}
          {selectedClass ? (
          <>
          <section aria-labelledby="students-title" className="reference-section">
            <h2 id="students-title">Desempenho da {selectedClass.name}</h2>
            <p>Cada verificação no Playground conta como uma tentativa. Selecione o número de questões para revisar os erros e dar feedback.</p>
            <div className="student-table-wrap" role="region" aria-label="Desempenho por estudante" tabIndex={0}>
              <table className="student-table">
                <caption className="sr-only">Acertos, questões com erro e progresso por trilha</caption>
                <thead><tr>
                  <th scope="col">Estudante</th>
                  <th scope="col">Acertos</th>
                  <th scope="col">Erros e feedback</th>
                  {tracks.map(({ id, title }) => <th scope="col" key={id}>{title}</th>)}
                </tr></thead>
                <tbody>{sampleStudents.map((student) => {
                  const correct = student.checks - student.failedChecks;
                  return (
                    <tr key={student.id}>
                      <th scope="row">{student.name}<small>{student.id === "local" ? "Neste navegador" : "Exemplo"}</small></th>
                      <td data-label="Acertos">{student.checks ? (
                        <div><strong>{Math.round(100 * correct / student.checks)}%</strong><small>{correct} de {student.checks}</small></div>
                      ) : "Sem tentativas"}</td>
                      <td data-label="Erros e feedback"><StudentReview student={student} /></td>
                      {student.progress.map((value, column) => (
                        <td key={tracks[column].id} data-label={tracks[column].title}>
                          <span className="track-score">{value}%<progress value={value} max={100} aria-label={tracks[column].title} /></span>
                        </td>
                      ))}
                    </tr>
                  );
                })}</tbody>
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
          ) : null}
        </>
      )}
    </div>
  );
}
