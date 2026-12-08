"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import type { Role } from "../demo-state";
import { useDemo } from "../platform";

export function AccessForm({ initialRole }: { initialRole: Role }) {
  const router = useRouter();
  const { demo, ready, setDemo } = useDemo();
  const [mode, setMode] = useState<"entrar" | "criar">("entrar");
  const [role, setRole] = useState(initialRole);
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const creating = mode === "criar";

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ready) return;
    const alias = name.trim();
    if (creating && alias.length < 2) {
      setError("Informe um apelido fictício com pelo menos 2 caracteres.");
      input.current?.focus();
      return;
    }
    setDemo((state) => ({
      ...state,
      role,
      studentName: creating && role === "estudante" ? alias : state.studentName,
      educatorName: creating && role === "educador" ? alias : state.educatorName,
    }));
    router.push(role === "educador" ? "/educador" : "/");
  }

  return (
    <div className="reference-page access-page">
      <h1>Acesso ao AcessiCode</h1>
      <p className="page-description">Escolha um perfil para explorar a demonstração. Use um apelido fictício ao criar um perfil.</p>
      {demo.role ? (
        <div className="profile-status">
          Perfil ativo <strong>{demo.role === "educador" ? demo.educatorName : demo.studentName}</strong>
          <button type="button" className="text-button" onClick={() => setDemo((state) => ({ ...state, role: null }))}>Sair do perfil</button>
        </div>
      ) : null}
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
          <div className="demo-field">
            <label htmlFor="nickname">Apelido fictício</label>
            <input id="nickname" type="text" ref={input} required maxLength={32} value={name} autoComplete="off"
              aria-invalid={Boolean(error)} aria-describedby={error ? "nickname-error" : undefined}
              onChange={(event) => { setName(event.target.value); setError(""); }} />
            <p id="nickname-error" role="alert">{error}</p>
          </div>
        ) : null}
        <p>Os dados da atividade são guardados neste navegador. <Link href="/privacidade">Como funciona a privacidade</Link></p>
        <button type="submit" className="button primary" disabled={!ready}>{creating ? "Criar e entrar" : "Entrar na demonstração"}</button>
      </form>
    </div>
  );
}
