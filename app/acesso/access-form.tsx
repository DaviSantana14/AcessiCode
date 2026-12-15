"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import type { KnowledgeLevel, Role } from "../demo-state";
import { useDemo } from "../platform";

export function AccessForm({ initialRole }: { initialRole: Role }) {
  const router = useRouter();
  const { demo, ready, setDemo } = useDemo();
  const [mode, setMode] = useState<"entrar" | "criar">("entrar");
  const [role, setRole] = useState(initialRole);
  const [name, setName] = useState("");
  const [email, setEmail] = useState(demo.accountEmail);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [assessment, setAssessment] = useState<Record<string, number>>({});
  const [placement, setPlacement] = useState<{ level: KnowledgeLevel; score: number; recommended: string } | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const creating = mode === "criar";

  const questions = [
    { id: "html", title: "HTML semântico", text: "Estruturo páginas com main, section, header, nav e títulos." },
    { id: "aria", title: "WAI-ARIA", text: "Uso nome, função e estado acessíveis em componentes interativos." },
    { id: "foco", title: "Gerenciamento de foco", text: "Organizo navegação por teclado, foco visível e retorno do foco." },
    { id: "formularios", title: "Formulários", text: "Associo rótulos, erros, grupos e campos obrigatórios." },
    { id: "componentes", title: "Componentes interativos", text: "Reconheço padrões de tabs, accordion, modal e menu." },
  ];

  function calculatePlacement() {
    const total = Object.values(assessment).reduce((sum, value) => sum + value, 0);
    const level: KnowledgeLevel = total <= 3 ? "Iniciante"
      : total <= 7 ? "Básico"
      : total <= 11 ? "Intermediário"
      : "Avançado";
    const recommendation = Object.entries(assessment).sort((first, second) => first[1] - second[1])[0]?.[0];
    const trackNames: Record<string, string> = {
      html: "HTML Semântico",
      aria: "Fundamentos de WAI-ARIA",
      foco: "Gerenciamento de Foco",
      formularios: "Formulários Acessíveis",
      componentes: "Componentes Interativos",
    };
    return { level, score: total, recommended: trackNames[recommendation] ?? "HTML Semântico" };
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ready) return;
    const alias = name.trim();
    const normalizedEmail = email.trim().toLowerCase();
    if (creating && alias.length < 2) {
      setError("Informe um apelido fictício com pelo menos 2 caracteres.");
      input.current?.focus();
      return;
    }
    if (!normalizedEmail || !normalizedEmail.includes("@")) {
      setError("Informe um e-mail fictício válido.");
      return;
    }
    if (password.length < 6) {
      setError("A senha de demonstração deve ter pelo menos 6 caracteres.");
      return;
    }
    if (creating && role === "estudante" && Object.keys(assessment).length !== questions.length) {
      setError("Responda todas as perguntas para concluir o nivelamento.");
      return;
    }
    const result = creating && role === "estudante" ? calculatePlacement() : null;
    setDemo((state) => ({
      ...state,
      role,
      studentName: creating && role === "estudante" ? alias : state.studentName,
      educatorName: creating && role === "educador" ? alias : state.educatorName,
      accountEmail: normalizedEmail,
      knowledgeLevel: result?.level ?? state.knowledgeLevel,
      knowledgeScores: result ? assessment : state.knowledgeScores,
    }));
    if (result) {
      setPlacement(result);
      setPassword("");
      return;
    }
    router.push(role === "educador" ? "/educador" : "/");
  }

  return (
    <div className="reference-page access-page">
      <h1>Acesso ao AcessiCode</h1>
      <p className="page-description">Entre ou crie um perfil de demonstração. Não use uma senha real ou dados pessoais.</p>
      {demo.role ? (
        <div className="profile-status">
          Perfil ativo <strong>{demo.role === "educador" ? demo.educatorName : demo.studentName}</strong>
          <button type="button" className="text-button" onClick={() => setDemo((state) => ({ ...state, role: null }))}>Sair do perfil</button>
        </div>
      ) : null}
      {placement ? (
        <section className="assessment-result" aria-labelledby="placement-title">
          <p className="concept-label">Nivelamento concluído</p>
          <h2 id="placement-title">Seu nível: {placement.level}</h2>
          <p>
            Resultado geral: {placement.score} de {questions.length * 3} pontos.
            Trilha recomendada: <strong>{placement.recommended}</strong>.
          </p>
          <button type="button" className="button primary" onClick={() => router.push("/")}>Ver trilhas recomendadas</button>
        </section>
      ) : (
      <form noValidate onSubmit={submit} className="demo-form">
        <div className="control-group" role="group" aria-label="Tipo de acesso">
          <button type="button" aria-pressed={!creating} onClick={() => { setMode("entrar"); setError(""); }}>Entrar</button>
          <button type="button" aria-pressed={creating} onClick={() => setMode("criar")}>Criar perfil</button>
        </div>
        <fieldset>
          <legend>Perfil de demonstração</legend>
          <label><input type="radio" name="perfil" value="estudante" checked={role === "estudante"} onChange={() => setRole("estudante")} /> Estudante</label>
          <label><input type="radio" name="perfil" value="educador" checked={role === "educador"} onChange={() => setRole("educador")} /> Educador</label>
        </fieldset>
        {creating ? (
          <>
            <div className="demo-field">
              <label htmlFor="nickname">Apelido fictício</label>
              <input id="nickname" type="text" ref={input} required maxLength={32} value={name} autoComplete="off"
                aria-invalid={Boolean(error)}
                onChange={(event) => { setName(event.target.value); setError(""); }} />
            </div>
            {role === "estudante" ? (
              <fieldset className="assessment-fields">
                <legend>Teste rápido de nivelamento</legend>
                <p>Responda com sinceridade. A avaliação escolhe seu ponto de partida.</p>
                {questions.map((question, questionIndex) => (
                  <fieldset key={question.id}>
                    <legend>{questionIndex + 1}. {question.title}</legend>
                    <p>{question.text}</p>
                    {[
                      { value: 0, label: "Ainda não conheço" },
                      { value: 1, label: "Conhecimento básico" },
                      { value: 2, label: "Conhecimento intermediário" },
                      { value: 3, label: "Conhecimento avançado" },
                    ].map((option) => (
                      <label key={option.value}>
                        <input type="radio" name={question.id} value={option.value}
                          checked={assessment[question.id] === option.value}
                          onChange={() => setAssessment((state) => ({ ...state, [question.id]: option.value }))} />
                        {option.label}
                      </label>
                    ))}
                  </fieldset>
                ))}
              </fieldset>
            ) : null}
          </>
        ) : null}
        <div className="demo-field">
          <label htmlFor="email">E-mail fictício</label>
          <input id="email" type="email" required maxLength={120} value={email} autoComplete="email"
            onChange={(event) => { setEmail(event.target.value); setError(""); }} />
        </div>
        <div className="demo-field">
          <label htmlFor="password">Senha de demonstração</label>
          <input id="password" type="password" required minLength={6} maxLength={64} value={password} autoComplete={creating ? "new-password" : "current-password"}
            aria-invalid={Boolean(error)} aria-describedby={error ? "access-error" : undefined}
            onChange={(event) => { setPassword(event.target.value); setError(""); }} />
        </div>
        <p id="access-error" role="alert">{error}</p>
        <p>Os dados da atividade são guardados neste navegador. <Link href="/privacidade">Como funciona a privacidade</Link></p>
        <button type="submit" className="button primary" disabled={!ready}>{creating ? "Criar e entrar" : "Entrar na demonstração"}</button>
      </form>
      )}
    </div>
  );
}
