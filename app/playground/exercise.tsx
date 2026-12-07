"use client";

import Link from "next/link";
import { useContext, useRef, useState } from "react";
import { Icon } from "../icons";
import { lessons, tracks } from "../lessons";
import { Session } from "../platform";
import { buttonAnnouncement, focusableButtons, previewDocument, readDemoHtml } from "./demo-html";

export function Exercise({ track }: { track: (typeof tracks)[number] }) {
  const lesson = lessons[track.id];
  const { contrast, completed, complete } = useContext(Session);
  const [code, setCode] = useState(lesson.starter);
  const [preview, setPreview] = useState(lesson.starter);
  const [result, setResult] = useState<boolean | null>(null);
  const [reader, setReader] = useState(false);
  const [announcements, setAnnouncements] = useState<string[]>([]);
  const [announcement, setAnnouncement] = useState("");
  const editor = useRef<HTMLTextAreaElement>(null);
  const gutter = useRef<HTMLDivElement>(null);
  const lines = code.split("\n");
  const issueLine = Math.max(0, lines.findIndex((line) => lesson.target.test(line)));

  function updateCode(value: string) {
    const previewHtml = readDemoHtml(value);
    setCode(value);
    setPreview(previewHtml.innerHTML);
    setResult(null);
    setAnnouncement("");
    if (reader) setAnnouncements(focusableButtons(previewHtml.content).map(buttonAnnouncement));
  }

  function checkCode() {
    const { content } = readDemoHtml(code);
    const controls = focusableButtons(content);
    const passed = lesson.selector
      ? Boolean(content.querySelector(lesson.selector)) && (track.id !== "html" || /<\/main\s*>/i.test(code))
      : controls.length >= 2 && controls.every((button) => button.tabIndex === 0);

    setResult(passed);
    if (passed) complete(track.id);
  }

  function toggleReader() {
    if (!reader) setAnnouncements(focusableButtons(readDemoHtml(code).content).map(buttonAnnouncement));
    setAnnouncement("");
    setReader(!reader);
  }

  function focusIssue() {
    const offset = issueLine === 0 ? 0 : lines.slice(0, issueLine).join("\n").length + 1;
    editor.current?.focus();
    editor.current?.setSelectionRange(offset, offset + lines[issueLine].length);
  }

  return (
    <div className="lesson-page">
      <Link href="/" className="back-link"><Icon name="back" size={17} /> Voltar às trilhas</Link>
      <div className="lesson-heading">
        <div>
          <p className="lesson-meta">{track.title}<span aria-hidden="true" />Lição {lesson.number} de {track.total}</p>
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
          <div className="panel-heading"><h2 id="editor-title"><Icon name="code" size={20} /> Editor HTML</h2>
            <button type="button" className="text-button reset-button" onClick={() => updateCode(lesson.starter)}><Icon name="reset" size={16} /> Restaurar</button>
          </div>
          <div className="code-area">
            <div className="line-numbers" ref={gutter} aria-hidden="true">
              {lines.map((_, index) => <div key={index}>{index + 1}</div>)}
            </div>
            <textarea ref={editor} aria-labelledby="editor-title" spellCheck={false} autoCapitalize="off" autoComplete="off" wrap="off" value={code}
              onScroll={(event) => { if (gutter.current) gutter.current.scrollTop = event.currentTarget.scrollTop; }}
              onChange={(event) => updateCode(event.target.value)} />
          </div>
        </section>

        <section className="output-panel" aria-labelledby="output-title">
          <div className="panel-heading"><h2 id="output-title"><Icon name={reader ? "aria" : "layout"} size={20} /> {reader ? "Simulador de leitor" : "Prévia"}</h2>
            <button type="button" className="text-button reader-toggle" aria-pressed={reader} onClick={toggleReader}>Blind Mode</button>
          </div>
          {reader ? (
            <div className="reader-output">
              <p>Use <kbd>Tab</kbd> ou <kbd>Shift</kbd> + <kbd>Tab</kbd> para percorrer os botões do exemplo.</p>
              <div className="reader-keys">
                {announcements.length ? announcements.map((item, index) => (
                  <button key={index} type="button" onFocus={() => setAnnouncement(item)} onClick={() => setAnnouncement(item)} aria-label={`Anúncio ${index + 1}`}>
                    {index + 1}
                  </button>
                )) : <span>O exemplo está sem botões focáveis.</span>}
              </div>
              <p className="announcement" role="status">{announcement || "O anúncio simulado aparece aqui."}</p>
            </div>
          ) : <iframe sandbox="" title="Prévia do HTML do exercício" srcDoc={previewDocument(preview, contrast)} />}
        </section>
      </div>

      <div className="check-row">
        <button type="button" className="button primary" onClick={checkCode}><Icon name="check" size={19} /> Verificar código</button>
        {completed.includes(track.id) ? <Link href="/" className="button secondary">Voltar às trilhas <Icon name="arrow" size={17} /></Link> : null}
      </div>

      <section className={`feedback${result === true ? " passed" : result === false ? " failed" : ""}`} aria-labelledby="feedback-title">
        <h2 id="feedback-title">Resultado da verificação</h2>
        <div role="status">
          {result === null ? <p>Verifique o código para receber feedback sobre este exercício.</p> : result ? (
            <p><Icon name="check" size={19} /> <strong>Lição concluída.</strong> O código atende ao objetivo deste exercício.</p>
          ) : (
            <><p><Icon name="alert" size={19} /> <strong>{lesson.issue}</strong></p><p>{lesson.impact}</p></>
          )}
        </div>
        {result === false ? <button type="button" className="text-button feedback-link" onClick={focusIssue}>Ir para a linha {issueLine + 1}</button> : null}
      </section>
    </div>
  );
}
