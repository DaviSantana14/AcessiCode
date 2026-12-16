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
  const [className, setClassName] = useState(demo.className);
  const [classCode, setClassCode] = useState(demo.classCode);
  const [error, setError] = useState("");
  const [assessment, setAssessment] = useState<Record<string, number>>({});
  const [placement, setPlacement] = useState<{ level: KnowledgeLevel; score: number; recommended: string } | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const creating = mode === "criar";

  const questions = [
    {
      id: "estrutura",
      title: "Conteúdo principal",
      text: "Qual elemento deve envolver o conteúdo principal e único da página?",
      options: [
        { value: 0, label: "<div>" },
        { value: 1, label: "<section>" },
        { value: 2, label: "<article>" },
        { value: 3, label: "<main>" },
      ],
    },
    {
      id: "titulos",
      title: "Hierarquia de títulos",
      text: "Como a hierarquia de títulos deve ser organizada?",
      options: [
        { value: 0, label: "Usando apenas <h1> em toda a página" },
        { value: 1, label: "Usando <h1>, <h2> e <h3> sem ordem" },
        { value: 2, label: "Começando por <h2> em cada seção" },
        { value: 3, label: "Um <h1> principal e subtítulos em sequência lógica" },
      ],
    },
    {
      id: "rotulos",
      title: "Rótulos de formulário",
      text: "Qual é a forma mais adequada de identificar um campo de busca?",
      options: [
        { value: 0, label: "Somente com placeholder" },
        { value: 1, label: "Com aria-label em qualquer situação" },
        { value: 2, label: "Com um <span> antes do campo" },
        { value: 3, label: "Com <label for=\"busca\"> ligado ao campo pelo id" },
      ],
    },
    {
      id: "imagens",
      title: "Texto alternativo",
      text: "Como uma imagem decorativa deve ser marcada?",
      options: [
        { value: 0, label: "Com alt=\"imagem\"" },
        { value: 1, label: "Com alt sem texto" },
        { value: 2, label: "Com aria-label=\"imagem decorativa\"" },
        { value: 3, label: "Com alt=\"\" para não repetir informação" },
      ],
    },
    {
      id: "listas",
      title: "Conteúdo em lista",
      text: "Qual marcação representa corretamente uma lista de itens?",
      options: [
        { value: 0, label: "<div><div>Item</div></div>" },
        { value: 1, label: "<p>Item<br>Item</p>" },
        { value: 2, label: "<ol><span>Item</span></ol>" },
        { value: 3, label: "<ul><li>Item</li><li>Outro item</li></ul>" },
      ],
    },
    {
      id: "botoes",
      title: "Botões e links",
      text: "Qual elemento deve ser usado para executar uma ação na página?",
      options: [
        { value: 0, label: "<a> sem atributo href" },
        { value: 1, label: "<span onclick=\"...\">" },
        { value: 2, label: "<div role=\"button\">" },
        { value: 3, label: "<button type=\"button\">" },
      ],
    },
  ];

  function calculatePlacement() {
    const total = Object.values(assessment).reduce((sum, value) => sum + value, 0);
    const level: KnowledgeLevel = total <= 5 ? "Iniciante"
      : total <= 10 ? "Básico"
      : total <= 14 ? "Intermediário"
      : "Avançado";
    return { level, score: total, recommended: "HTML Semântico" };
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ready) return;
    const alias = name.trim();
    const normalizedEmail = email.trim().toLowerCase();
    if (creating && alias.length < 2) {
      setError("Informe um nome com pelo menos 2 caracteres.");
      input.current?.focus();
      return;
    }
    if (!normalizedEmail || !normalizedEmail.includes("@")) {
      setError("Informe um e-mail válido.");
      return;
    }
    if (password.length < 6) {
      setError("A senha deve ter pelo menos 6 caracteres.");
      return;
    }
    if (creating && role === "educador" && className.trim().length < 2) {
      setError("Informe o nome da turma.");
      return;
    }
    const normalizedClassCode = classCode.trim().toUpperCase().replace(/\s+/g, "-");
    if (creating && (!/^[A-Z0-9-]{4,12}$/.test(normalizedClassCode))) {
      setError("Informe um código de turma com 4 a 12 letras ou números.");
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
      className: creating && role === "educador" ? className.trim() : state.className,
      classCode: creating ? normalizedClassCode : state.classCode,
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
      <p className="page-description">Entre ou crie seu perfil para começar a aprender.</p>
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
          <legend>Tipo de perfil</legend>
          <label><input type="radio" name="perfil" value="estudante" checked={role === "estudante"} onChange={() => setRole("estudante")} /> Estudante</label>
          <label><input type="radio" name="perfil" value="educador" checked={role === "educador"} onChange={() => setRole("educador")} /> Educador</label>
        </fieldset>
        {creating ? (
          <>
            <div className="demo-field">
              <label htmlFor="nickname">Nome</label>
              <input id="nickname" type="text" ref={input} required maxLength={32} value={name} autoComplete="off"
                aria-invalid={Boolean(error)}
                onChange={(event) => { setName(event.target.value); setError(""); }} />
            </div>
            {role === "educador" ? (
              <>
                <div className="demo-field">
                  <label htmlFor="class-name">Nome da turma</label>
                  <input id="class-name" type="text" required maxLength={32} value={className}
                    onChange={(event) => { setClassName(event.target.value); setError(""); }} />
                </div>
                <div className="demo-field">
                  <label htmlFor="class-code">Código da turma</label>
                  <input id="class-code" type="text" required minLength={4} maxLength={12} value={classCode}
                    placeholder="Ex.: TURMA-A" autoComplete="off"
                    onChange={(event) => { setClassCode(event.target.value.toUpperCase()); setError(""); }} />
                </div>
              </>
            ) : (
              <div className="demo-field">
                <label htmlFor="class-code">Código da turma</label>
                <input id="class-code" type="text" required minLength={4} maxLength={12} value={classCode}
                  placeholder="Ex.: TURMA-A" autoComplete="off"
                  onChange={(event) => { setClassCode(event.target.value.toUpperCase()); setError(""); }} />
              </div>
            )}
            {role === "estudante" ? (
              <fieldset className="assessment-fields">
                <legend>Teste rápido de nivelamento</legend>
                <p>Escolha a alternativa correta em cada pergunta sobre HTML semântico.</p>
                {questions.map((question, questionIndex) => (
                  <fieldset key={question.id}>
                    <legend>{questionIndex + 1}. {question.title}</legend>
                    <p>{question.text}</p>
                    {question.options.map((option) => (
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
          <label htmlFor="email">E-mail</label>
          <input id="email" type="email" required maxLength={120} value={email} autoComplete="email"
            onChange={(event) => { setEmail(event.target.value); setError(""); }} />
        </div>
        <div className="demo-field">
          <label htmlFor="password">Senha</label>
          <input id="password" type="password" required minLength={6} maxLength={64} value={password} autoComplete={creating ? "new-password" : "current-password"}
            aria-invalid={Boolean(error)} aria-describedby={error ? "access-error" : undefined}
            onChange={(event) => { setPassword(event.target.value); setError(""); }} />
        </div>
        <p id="access-error" role="alert">{error}</p>
        <p>Os dados da atividade são guardados neste navegador. <Link href="/privacidade">Saiba mais</Link></p>
        <button type="submit" className="button primary" disabled={!ready}>{creating ? "Criar e entrar" : "Entrar"}</button>
      </form>
      )}
    </div>
  );
}
