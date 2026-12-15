"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Icon } from "../icons";
import { studyTime } from "../demo-state";
import { lessons, tracks } from "../lessons";
import { useDemo } from "../platform";

export default function Account() {
  const router = useRouter();
  const { demo, ready, setDemo } = useDemo();

  function signOut() {
    setDemo((state) => ({ ...state, role: null }));
    router.replace("/acesso");
  }

  if (!ready) {
    return <div className="reference-page"><p role="status">Carregando as informações da conta.</p></div>;
  }

  if (!demo.role) {
    return (
      <div className="reference-page">
        <h1>Minha conta</h1>
        <p className="page-description">Entre para consultar as informações do perfil.</p>
        <Link className="button primary" href="/acesso">Ir para o acesso</Link>
      </div>
    );
  }

  const name = demo.role === "educador" ? demo.educatorName : demo.studentName;
  const completedLessons = lessons.filter(({ id }) => demo.completed.includes(id)).length;

  return (
    <div className="reference-page account-page">
      <Link href="/" className="back-link"><Icon name="back" size={17} /> Voltar às trilhas</Link>
      <h1>Minha conta</h1>
      <p className="page-description">Informações do seu perfil neste navegador.</p>

      <section className="account-card" aria-labelledby="account-details-title">
        <h2 id="account-details-title">Dados do perfil</h2>
        <dl className="account-details">
          <div><dt>Nome</dt><dd>{name}</dd></div>
          <div><dt>E-mail</dt><dd>{demo.accountEmail || "Não informado"}</dd></div>
          <div><dt>Perfil</dt><dd>{demo.role === "estudante" ? "Estudante" : "Educador"}</dd></div>
          {demo.role === "estudante" ? (
            <>
              <div><dt>Nível inicial</dt><dd>{demo.knowledgeLevel}</dd></div>
              <div><dt>Lições concluídas</dt><dd>{completedLessons} de {lessons.length}</dd></div>
              <div><dt>Tempo de estudo</dt><dd>{studyTime(demo.studySeconds)}</dd></div>
            </>
          ) : null}
        </dl>
      </section>

      {demo.role === "estudante" && Object.keys(demo.knowledgeScores).length ? (
        <section className="reference-section" aria-labelledby="assessment-title">
          <h2 id="assessment-title">Resultado do nivelamento</h2>
          <p>Respostas registradas ao criar o perfil:</p>
          <ul className="account-scores">
            {tracks.map(({ id, title }) => {
              const score = demo.knowledgeScores[id];
              if (score === undefined) return null;
              const levels = ["Ainda não conheço", "Básico", "Intermediário", "Avançado"];
              return <li key={id}><strong>{title}:</strong> {levels[score] ?? "Não informado"}</li>;
            })}
          </ul>
        </section>
      ) : null}

      <section className="account-actions" aria-label="Ações da conta">
        <Link href="/preferencias" className="button secondary">Preferências de acessibilidade</Link>
        <button type="button" className="button primary" onClick={signOut}>Sair da conta</button>
      </section>
      <p className="account-note">Este perfil de demonstração e seus dados são armazenados apenas neste navegador. O acesso não usa autenticação de servidor.</p>
    </div>
  );
}
