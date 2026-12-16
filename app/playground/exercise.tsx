"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Icon } from "../icons";
import { lessons, lessonUrl, tracks, type Lesson, type Rule } from "../lessons";
import { getLessonConcept } from "../lesson-concepts";
import { useDemo } from "../platform";
import { failedRules, pageAnnouncements, previewDocument, readDemoHtml, sourceLines, traceReading, type ReadingStep } from "./demo-html";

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
  const [stage, setStage] = useState<"conceito" | "pratica">(initialReader ? "pratica" : "conceito");
  const [pane, setPane] = useState<"html" | "css">(lesson.css ? "css" : "html");
  const [result, setResult] = useState<Rule[] | null>(null);
  const [audioStatus, setAudioStatus] = useState("");
  const [readingPage, setReadingPage] = useState(false);
  const [readingLine, setReadingLine] = useState<number | null>(null);
  const [readingList, setReadingList] = useState<"controls" | "structure">(
    lesson.id === "estrutura" ? "structure" : "controls"
  );
  const speechRef = useRef<SpeechSynthesisUtterance | null>(null);
  const editor = useRef<HTMLTextAreaElement>(null);
  const gutter = useRef<HTMLDivElement>(null);
  const preview = useRef<HTMLIFrameElement>(null);
  const readerTitle = useRef<HTMLHeadingElement>(null);
  const draft = demo.drafts[lesson.id] ?? { html: lesson.starter, css: lesson.css ?? "" };
  const source = useMemo(() => readDemoHtml(draft.html), [draft.html]);
  const lineByElement = useMemo(() => sourceLines(draft.html, source.content), [draft.html, source]);
  const trace = useMemo(() => traceReading(source.content), [source]);
  const lines = draft[pane].split("\n");
  const course = lessons.filter((entry) => entry.track === track.id);
  const number = course.indexOf(lesson) + 1;
  const nextLesson = course[number];
  const passed = result?.length === 0;
  const lessonConcept = getLessonConcept(lesson);
  const concept = lesson.concept ?? (
    track.id === "html"
      ? "HTML semântico usa elementos que descrevem o significado do conteúdo, não apenas sua aparência."
      : track.id === "aria"
        ? "WAI-ARIA complementa o HTML quando recursos interativos precisam de nome, função ou estado acessíveis."
        : track.id === "foco"
          ? "O gerenciamento de foco garante que pessoas usuárias de teclado saibam onde estão e consigam navegar e agir."
          : track.id === "formularios"
            ? "Formulários acessíveis oferecem contexto, instruções, mensagens de erro e recuperação previsíveis."
            : "Componentes interativos precisam de semântica, estado, associação e navegação consistente."
  );
  const impact = lesson.rules[0]?.impact;
  const keyIdea = track.id === "html"
    ? "Escolha elementos pelo significado do conteúdo e use títulos e rótulos em uma ordem compreensível."
    : track.id === "aria"
      ? "A primeira escolha é o HTML nativo; o ARIA deve complementar nome, função e estado quando não houver alternativa nativa."
      : track.id === "foco"
        ? "A ordem do teclado deve seguir o conteúdo visual, os controles devem permanecer visíveis em foco e ações comuns devem funcionar por teclado."
        : track.id === "formularios"
          ? "Use rótulos claros, grupos coerentes e erros associados ao campo que precisa ser corrigido."
          : "Use semântica explícita apenas quando ela representa um padrão real e mantenha estados e teclado previsíveis.";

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
      if (speechRef.current) {
        speechRef.current = null;
        window.speechSynthesis?.cancel();
      }
    };
  }, [lesson.id, setDemo]);

  function setDraft(html: string, css: string) {
    setDemo((state) => ({ ...state, drafts: { ...state.drafts, [lesson.id]: { html, css } } }));
    setResult(null);
    resetAudio();
  }

  function checkCode() {
    const failures = failedRules(lesson, draft.html, draft.css);
    setResult(failures);
    if (demo.role !== "estudante") return;
    setDemo((state) => {
      const issues = { ...state.issues };
      for (const { id } of failures) issues[id] = (issues[id] ?? 0) + 1;
      const lastFailedAttempts = { ...state.lastFailedAttempts };
      if (failures.length) {
        lastFailedAttempts[lesson.id] = {
          code: lesson.css ? draft.css : draft.html,
          ruleIds: failures.map((rule) => rule.id),
        };
      }
      return {
        ...state, checks: state.checks + 1, issues, lastFailedAttempts,
        failedChecks: state.failedChecks + (failures.length ? 1 : 0),
        lastCheckPassed: { ...state.lastCheckPassed, [lesson.id]: failures.length === 0 },
        completed: failures.length || state.completed.includes(lesson.id) ? state.completed : [...state.completed, lesson.id],
      };
    });
  }

  useLayoutEffect(() => {
    const field = editor.current;
    const row = gutter.current?.querySelector<HTMLElement>("[data-reading]");
    if (!field || !row) return;
    const top = row.offsetTop;
    const bottom = top + row.offsetHeight;
    if (top < field.scrollTop || bottom > field.scrollTop + field.clientHeight) {
      field.scrollTop = top - 2 * row.offsetHeight;
    }
    if (gutter.current) gutter.current.scrollTop = field.scrollTop;
  }, [readingLine, pane]);

  function highlightReading(element: Element | null) {
    setReadingLine(element ? lineByElement.get(element) ?? null : null);
    const doc = preview.current?.contentDocument;
    if (!doc) return;
    doc.querySelector("[data-reading]")?.removeAttribute("data-reading");
    if (!element) return;
    const id = element.getAttribute("data-preview-id");
    const target = doc.querySelector(`[data-preview-id="${id}"]`);
    target?.setAttribute("data-reading", "");
    target?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }

  function resetAudio() {
    highlightReading(null);
    if (speechRef.current) {
      speechRef.current = null;
      window.speechSynthesis?.cancel();
    }
    setReadingPage(false);
    setAudioStatus("");
  }

  useEffect(() => {
    window.speechSynthesis?.getVoices();
    if (initialReader) readerTitle.current?.focus();
  }, [initialReader]);

  function speak(announcements: ReadingStep[], wholePage = false) {
    resetAudio();
    if (!announcements.length) {
      setAudioStatus("Nenhum conteúdo disponível para leitura.");
      return;
    }
    const speech = window.speechSynthesis;
    const voice = speech?.getVoices().find((option) => option.localService && option.lang.toLowerCase().startsWith("pt"));
    if (!voice) {
      setAudioStatus("Voz local em português indisponível. O anúncio continua disponível em texto.");
      return;
    }
    setPane("html");
    setReadingPage(wholePage);
    const play = (index: number) => {
      const { element, announcement } = announcements[index];
      const utterance = new SpeechSynthesisUtterance(announcement);
      utterance.voice = voice;
      utterance.lang = voice.lang;
      speechRef.current = utterance;
      utterance.onstart = () => {
        if (speechRef.current === utterance) highlightReading(element);
      };
      utterance.onend = () => {
        if (speechRef.current !== utterance) return;
        highlightReading(null);
        speechRef.current = null;
        if (index + 1 < announcements.length) play(index + 1);
        else setReadingPage(false);
      };
      utterance.onerror = () => {
        if (speechRef.current !== utterance) return;
        highlightReading(null);
        speechRef.current = null;
        setReadingPage(false);
        setAudioStatus("Não foi possível ler em voz alta. O anúncio continua disponível em texto.");
      };
      speech.speak(utterance);
    };
    play(0);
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
      if (event.key === "Escape") {
        resetAudio();
        preview.current?.focus();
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

      {stage === "conceito" ? (
        <section className="lesson-concept" aria-labelledby="concept-title">
          <p className="concept-label"><Icon name="aria" size={19} /> Aprenda antes de codar</p>
          <h2 id="concept-title">{lesson.title}</h2>
          <p className="concept-summary">{lesson.description}</p>
          <div className="concept-body">
            <section aria-labelledby="explanation-title">
              <h3 id="explanation-title">Entenda o conceito</h3>
              <p>{lessonConcept?.explanation ?? concept}</p>
            </section>
            <section aria-labelledby="example-title">
              <h3 id="example-title">Exemplo</h3>
              <pre><code>{lessonConcept?.example ?? lesson.example[1]}</code></pre>
            </section>
            <section className="concept-caution" aria-labelledby="mistake-title">
              <h3 id="mistake-title">Erro comum</h3>
              <p>{lessonConcept?.commonMistake ?? keyIdea}</p>
            </section>
            {impact ? (
              <section aria-labelledby="impact-title">
                <h3 id="impact-title">Impacto para quem usa</h3>
                <p>{impact}</p>
              </section>
            ) : null}
            {lessonConcept ? (
              <section aria-labelledby="checklist-title">
                <h3 id="checklist-title">Antes de praticar, confira</h3>
                <ul>{lessonConcept.checklist.map((item) => <li key={item}>{item}</li>)}</ul>
              </section>
            ) : null}
          </div>
          <div className="concept-actions">
            <button type="button" className="button primary" onClick={() => setStage("pratica")}>
              Praticar no Playground <Icon name="arrow" size={17} />
            </button>
            <span className="lesson-time"><Icon name="clock" size={18} /> Estimativa: {lesson.time} min</span>
          </div>
        </section>
      ) : (
        <>
          <div className="practice-heading">
            <button type="button" className="text-button" onClick={() => { resetAudio(); setStage("conceito"); }}><Icon name="back" size={16} /> Revisar conceito</button>
            <span>Etapa prática</span>
          </div>
          <section className="instruction" aria-labelledby="exercise-title">
            <Icon name="bookmark" size={22} />
            <div><h2 id="exercise-title">Pratique no Playground</h2><p>{lesson.instruction}</p></div>
          </section>

      <div className="workbench">
        <div className="editor-preview">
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
                {lines.map((_, index) => (
                  <div key={index} data-reading={pane === "html" && readingLine === index + 1 ? "" : undefined}>
                    <span>{index + 1}</span>
                  </div>
                ))}
              </div>
              <textarea ref={editor} aria-labelledby="editor-title" aria-describedby={detailed ? "editor-help" : undefined} spellCheck={false}
                autoCapitalize="off" autoComplete="off" wrap="off" maxLength={8000} value={draft[pane]}
                onScroll={(event) => { if (gutter.current) gutter.current.scrollTop = event.currentTarget.scrollTop; }}
                onChange={(event) => pane === "html" ? setDraft(event.target.value, draft.css) : setDraft(draft.html, event.target.value)} />
              {detailed ? <p className="sr-only" id="editor-help">Campo de código de múltiplas linhas. Use Tab para sair do editor e avançar para a prévia.</p> : null}
            </div>
          </section>

          <section className="output-panel" aria-labelledby="preview-title">
            <div className="panel-heading">
              <h2 id="preview-title"><Icon name="layout" size={20} /> Prévia</h2>
            </div>
            <iframe ref={preview} sandbox="allow-same-origin" title="Prévia do HTML e CSS do exercício" srcDoc={previewDocument(source.innerHTML, draft.css, contrast)} />
          </section>
        </div>

        <section className="output-panel" aria-labelledby="reader-title">
          <div className="panel-heading">
            <h2 id="reader-title" ref={readerTitle} tabIndex={-1}><Icon name="aria" size={20} /> Simulador de leitor</h2>
          </div>
          <div className="reader-output">
            <button type="button" className="button primary"
              onClick={() => readingPage ? resetAudio() : speak(pageAnnouncements(source.content), true)}>
              {readingPage ? "Parar leitura" : <><Icon name="play" size={18} /> Ouvir tudo</>}
            </button>
            <p role="status">{audioStatus}</p>
            <div className="control-group" role="group" aria-label="Tipo de navegação simulada">
              <button type="button" aria-pressed={readingList === "structure"} onClick={() => { resetAudio(); setReadingList("structure"); }}>Estrutura e texto</button>
              <button type="button" aria-pressed={readingList === "controls"} onClick={() => { resetAudio(); setReadingList("controls"); }}>Controles</button>
            </div>
            <p className="reader-guide">
              {readingList === "structure"
                ? "Ouça uma região inteira ou escolha um título ou parágrafo para ouvir só esse trecho."
                : "Botões, links e campos aparecem na ordem de navegação com Tab."}
            </p>
            {trace[readingList].length ? (
              <ol className="reader-list" aria-label="Ordem dos anúncios">
                {trace[readingList].map(({ element, tag, announcement, explanation }, index) => (
                  <li key={index}>
                    <button type="button" aria-describedby={`reason-${index}`} onClick={() => speak([{ element, announcement }])}>
                      <code aria-hidden="true">&lt;{tag}&gt;</code>
                      <span>{announcement}</span>
                      <span className="reader-listen"><Icon name="play" size={16} /> Ouvir</span>
                    </button>
                    <p id={`reason-${index}`}>{explanation}</p>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="reader-empty">
                {readingList === "structure"
                  ? "Nenhum título, parágrafo ou região visível. Experimente adicionar um <h1> ou <main>."
                  : "Nenhum controle acessível pelo teclado. Experimente adicionar um <button>."}
              </p>
            )}
            <p className="reader-guide"><kbd>Tab</kbd> avança · <kbd>Shift</kbd> + <kbd>Tab</kbd> volta · <kbd>Esc</kbd> foca a prévia</p>
          </div>
        </section>
      </div>

      <div className="check-row">
        <button type="button" className="button primary" onClick={checkCode}><Icon name="check" size={19} /> Run check</button>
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

      <section className="evaluation-section" aria-labelledby="evaluation-title">
        <h2 id="evaluation-title">4.3. Estratégia de Avaliação</h2>
        <p>A avaliação na plataforma é contínua e essencialmente prática no Playground:</p>
        <ul>
          <li><strong>Validação Semântica (Accessible IDE):</strong> o botão Run check aciona o Semantic Validator com Human Impact Feedback.</li>
          <li><strong>Verificação no simulador de leitor</strong> — confira os anúncios e a ordem de foco pelo teclado.</li>
          <li><strong>Conclusão de Lição:</strong> uma lição é considerada concluída ao zerar as violações semânticas, atualizando o progresso e o tempo de estudo.</li>
          <li><strong>Painel do Educador:</strong> acompanhe o percentual de conclusão por trilha e os erros mais frequentes da turma.</li>
        </ul>
        <Link href="/educador" className="text-button">Abrir painel do educador</Link>
      </section>
        </>
      )}
    </div>
  );
}
