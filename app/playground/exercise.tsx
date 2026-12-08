"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { Icon } from "../icons";
import { lessons, lessonUrl, tracks, type Lesson, type Rule } from "../lessons";
import { useDemo } from "../platform";
import { failedRules, previewDocument, readDemoHtml, traceReading } from "./demo-html";

type Props = { track: (typeof tracks)[number]; lesson: Lesson; initialReader: boolean };

export function Exercise({ lessonId, initialReader }: { lessonId: string; initialReader: boolean }) {
  const { ready } = useDemo();
  const lesson = lessons.find(({ id }) => id === lessonId) ?? lessons[0];
  const track = tracks.find(({ id }) => id === lesson.track) ?? tracks[0];
  return ready ? <Workbench track={track} lesson={lesson} initialReader={initialReader} /> : (
    <div className="lesson-page"><h1>{lesson.title}</h1><p role="status">Carregando a lição.</p></div>
  );
}

function Workbench({ track, lesson, initialReader }: Props) {
  const { demo, setDemo } = useDemo();
  const { contrast, detailed } = demo.preferences;
  const [pane, setPane] = useState<"html" | "css">(lesson.css ? "css" : "html");
  const [result, setResult] = useState<Rule[] | null>(null);
  const [reader, setReader] = useState(initialReader);
  const [announcement, setAnnouncement] = useState("");
  const [audioStatus, setAudioStatus] = useState("");
  const [readingList, setReadingList] = useState<"controls" | "structure">("controls");
  const editor = useRef<HTMLTextAreaElement>(null);
  const gutter = useRef<HTMLDivElement>(null);
  const readerToggle = useRef<HTMLButtonElement>(null);
  const draft = demo.drafts[lesson.id] ?? { html: lesson.starter, css: lesson.css ?? "" };
  const source = useMemo(() => readDemoHtml(draft.html), [draft.html]);
  const trace = reader ? traceReading(source.content) : null;
  const lines = draft[pane].split("\n");
  const course = lessons.filter((entry) => entry.track === track.id);
  const number = course.indexOf(lesson) + 1;
  const nextLesson = lessons[lessons.indexOf(lesson) + 1];
  const passed = result?.length === 0;

  useEffect(() => {
    setDemo((state) => ({ ...state, currentLesson: lesson.id }));
    let started = document.visibilityState === "visible" ? Date.now() : null;
    const record = () => {
      const now = Date.now();
      const elapsed = started === null ? 0 : Math.floor((now - started) / 1000);
      started = document.visibilityState === "visible" ? now : null;
      if (elapsed > 0) setDemo((state) => ({ ...state, studySeconds: state.studySeconds + elapsed }));
    };
    const timer = window.setInterval(record, 5000);
    document.addEventListener("visibilitychange", record);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", record);
      record();
      window.speechSynthesis?.cancel();
    };
  }, [lesson.id, setDemo]);

  function setDraft(html: string, css: string) {
    setDemo((state) => ({ ...state, drafts: { ...state.drafts, [lesson.id]: { html, css } } }));
    setResult(null);
    setAnnouncement("");
    setAudioStatus("");
  }

  function checkCode() {
    const failures = failedRules(lesson, draft.html, draft.css);
    setResult(failures);
    setDemo((state) => {
      const issues = { ...state.issues };
      for (const { id } of failures) issues[id] = (issues[id] ?? 0) + 1;
      return {
        ...state, checks: state.checks + 1, issues,
        completed: failures.length || state.completed.includes(lesson.id) ? state.completed : [...state.completed, lesson.id],
      };
    });
  }

  function toggleReader() {
    setAnnouncement("");
    setAudioStatus("");
    if (reader) window.speechSynthesis?.cancel();
    setReader(!reader);
  }

  function speak() {
    const speech = window.speechSynthesis;
    const voice = speech?.getVoices().find((option) => option.localService && option.lang.toLowerCase().startsWith("pt"));
    if (!voice) {
      setAudioStatus("Voz local em português indisponível. O anúncio continua disponível em texto.");
      return;
    }
    const utterance = new SpeechSynthesisUtterance(announcement);
    utterance.voice = voice;
    utterance.lang = voice.lang;
    utterance.onerror = () => setAudioStatus("Não foi possível ler em voz alta. O anúncio continua disponível em texto.");
    speech.cancel();
    setAudioStatus("");
    speech.speak(utterance);
  }

  function sourceLine(rule: Rule) {
    const relevant = (lesson.css ? draft.css : draft.html).split("\n");
    return { relevant, line: Math.max(0, relevant.findIndex((line) => rule.target.test(line))) };
  }

  function focusIssue(rule: Rule) {
    const { relevant, line } = sourceLine(rule);
    setPane(lesson.css ? "css" : "html");
    requestAnimationFrame(() => {
      const field = editor.current;
      if (!field) return;
      const offset = line ? relevant.slice(0, line).join("\n").length + 1 : 0;
      field.focus();
      field.setSelectionRange(offset, offset + relevant[line].length);
      field.scrollTop = Math.max(0, (line - 2) * parseFloat(getComputedStyle(field).lineHeight));
    });
  }

  return (
    <div className="lesson-page" onKeyDown={(event) => {
      if (reader && event.key === "Escape") {
        toggleReader();
        readerToggle.current?.focus();
      }
    }}>
      <Link href={`/trilhas/${track.id}`} className="back-link"><Icon name="back" size={17} /> Voltar para {track.title}</Link>
      <div className="lesson-heading">
        <div>
          <p className="lesson-meta">{track.title} <span aria-hidden="true" /> Lição {number} de {course.length}</p>
          <h1>{lesson.title}</h1>
          <p>{lesson.description}</p>
        </div>
        <span className="lesson-time"><Icon name="clock" size={18} /> {lesson.time} min</span>
      </div>

      <section className="instruction" aria-labelledby="exercise-title">
        <Icon name="bookmark" size={22} />
        <div><h2 id="exercise-title">Seu exercício</h2><p>{lesson.instruction}</p></div>
      </section>

      <div className="workbench">
        <section className="editor-panel" aria-labelledby="editor-title">
          <div className="panel-heading"><h2 id="editor-title"><Icon name="code" size={20} /> Editor {pane.toUpperCase()}</h2>
            <button type="button" className="text-button reset-button" onClick={() => setDraft(lesson.starter, lesson.css ?? "")}><Icon name="reset" size={16} /> Restaurar</button>
          </div>
          <div className="control-group editor-switch" role="group" aria-label="Linguagem do editor">
            <button type="button" aria-pressed={pane === "html"} onClick={() => setPane("html")}>HTML</button>
            <button type="button" aria-pressed={pane === "css"} onClick={() => setPane("css")}>CSS</button>
          </div>
          <div className="code-area">
            <div className="line-numbers" ref={gutter} aria-hidden="true">
              {lines.map((_, index) => <div key={index}>{index + 1}</div>)}
            </div>
            <textarea ref={editor} aria-labelledby="editor-title" aria-describedby={detailed ? "editor-help" : undefined} spellCheck={false}
              autoCapitalize="off" autoComplete="off" wrap="off" maxLength={8000} value={draft[pane]}
              onScroll={(event) => { if (gutter.current) gutter.current.scrollTop = event.currentTarget.scrollTop; }}
              onChange={(event) => pane === "html" ? setDraft(event.target.value, draft.css) : setDraft(draft.html, event.target.value)} />
            {detailed ? <p className="sr-only" id="editor-help">Campo de código de múltiplas linhas. Use Tab para sair do editor e avançar para a prévia.</p> : null}
          </div>
        </section>

        <section className="output-panel" aria-labelledby="output-title">
          <div className="panel-heading"><h2 id="output-title"><Icon name={reader ? "aria" : "layout"} size={20} /> {reader ? "Simulador de leitor" : "Prévia"}</h2>
            <button ref={readerToggle} type="button" className="text-button reader-toggle" aria-pressed={reader} aria-controls="lesson-output" onClick={toggleReader}>Blind Mode</button>
          </div>
          <div id="lesson-output">
            {trace ? (
              <div className="reader-output">
                <p>Saída simulada. Explore com <kbd>Tab</kbd> e <kbd>Shift</kbd> + <kbd>Tab</kbd>. Use <kbd>Esc</kbd> para voltar à prévia.</p>
                <div className="control-group" role="group" aria-label="Tipo de navegação simulada">
                  <button type="button" aria-pressed={readingList === "controls"} onClick={() => { setReadingList("controls"); setAnnouncement(""); setAudioStatus(""); }}>Controles</button>
                  <button type="button" aria-pressed={readingList === "structure"} onClick={() => { setReadingList("structure"); setAnnouncement(""); setAudioStatus(""); }}>Títulos e regiões</button>
                </div>
                <div className="reader-keys">
                  {trace[readingList].length ? trace[readingList].map((item, index) => (
                    <button key={index} type="button" onFocus={() => setAnnouncement(item)} onClick={() => setAnnouncement(item)} aria-label={`Anúncio ${index + 1}`}>
                      {index + 1}
                    </button>
                  )) : <span>Nenhum elemento desse tipo no exemplo.</span>}
                </div>
                <p className="announcement" role="status">{announcement || "Foque um item para ver o anúncio."}</p>
                {announcement ? <button type="button" className="text-button" onClick={speak}>Ouvir anúncio</button> : null}
                <p role="status">{audioStatus}</p>
              </div>
            ) : <iframe sandbox="" title="Prévia do HTML e CSS do exercício" srcDoc={previewDocument(source.innerHTML, draft.css, contrast)} />}
          </div>
        </section>
      </div>

      <div className="check-row">
        <button type="button" className="button primary" onClick={checkCode}><Icon name="check" size={19} /> Verificar código</button>
        {passed ? <Link href={nextLesson ? lessonUrl(nextLesson) : "/"} className="button secondary">
          {nextLesson ? "Próxima lição" : "Concluir percurso"} <Icon name="arrow" size={17} />
        </Link> : null}
      </div>

      <section className={`feedback${passed ? " passed" : result ? " failed" : ""}`} aria-labelledby="feedback-title">
        <h2 id="feedback-title">Resultado da verificação</h2>
        <p role="status">{result === null ? "Verifique o código para receber feedback sobre este exercício." : passed
          ? "Lição concluída. O código atende ao objetivo deste exercício."
          : detailed ? `${result.length} ${result.length === 1 ? "barreira encontrada" : "barreiras encontradas"}. Confira a linha, o impacto e a referência abaixo.`
          : `${result.length} ${result.length === 1 ? "barreira encontrada" : "barreiras encontradas"}.`}</p>
        {result?.map((rule) => (
          <div key={rule.id} className="feedback-issue">
            <p><Icon name="alert" size={19} /> <strong>{rule.issue}</strong></p>
            <p>{rule.impact}</p>
            <div className="reference-actions">
              <button type="button" className="text-button feedback-link" onClick={() => focusIssue(rule)}>Ir para a linha {sourceLine(rule).line + 1}</button>
              <Link href={`/recursos?tema=${lesson.track}#${lesson.id}`}>Ver exemplo e WCAG {rule.criterion}</Link>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
