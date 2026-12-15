"use client";

import { useRef, useState } from "react";
import { initialDemo } from "../demo-state";
import { useDemo } from "../platform";

export default function Privacy() {
  const { setDemo } = useDemo();
  const confirmation = useRef<HTMLDialogElement>(null);
  const [deleted, setDeleted] = useState(false);

  return (
    <div className="reference-page privacy-page">
      <h1>Privacidade</h1>
      <p className="page-description">Entenda quais dados são guardados neste navegador.</p>
      <section className="reference-section" aria-labelledby="local-data">
        <h2 id="local-data">Dados deste navegador</h2>
        <p>O navegador guarda o perfil, o e-mail, o nível de conhecimento, os rascunhos, as preferências, o progresso e as contagens das verificações. A senha não é armazenada. O painel docente exibe o progresso e os tipos de erro da atividade.</p>
      </section>
      <section className="reference-section" aria-labelledby="clear-data">
        <h2 id="clear-data">Limpar dados locais</h2>
        <p>Você pode voltar ao estado inicial e remover o perfil, as lições salvas e as preferências.</p>
        <button type="button" className="button secondary" onClick={() => {
          setDeleted(false);
          confirmation.current?.showModal();
        }}>Limpar dados locais</button>
        <dialog ref={confirmation} className="confirm-dialog" aria-labelledby="confirm-title" aria-describedby="confirm-description">
          <h3 id="confirm-title">Limpar os dados deste navegador?</h3>
          <p id="confirm-description">O perfil, as preferências e as lições salvas serão removidos.</p>
          <form method="dialog" className="check-row">
            <button type="submit" className="button secondary">Cancelar</button>
            <button type="submit" className="button primary" onClick={() => {
              setDemo(initialDemo);
              setDeleted(true);
            }}>Confirmar limpeza</button>
          </form>
        </dialog>
        <p role="status">{deleted ? "Dados locais removidos." : ""}</p>
      </section>
    </div>
  );
}
