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
      <h1>Privacidade na demonstração</h1>
      <p className="page-description">Use perfis fictícios e evite inserir informações pessoais no editor.</p>
      <section className="reference-section" aria-labelledby="local-data">
        <h2 id="local-data">Dados deste navegador</h2>
        <p>O navegador guarda o perfil de exemplo, o e-mail fictício, o nível de conhecimento, os rascunhos, as preferências, o progresso e contagens das verificações. Senhas não são armazenadas nesta demonstração. O painel docente exibe o progresso e os tipos de erro da atividade. As preferências e os rascunhos ficam fora desse painel.</p>
      </section>
      <section className="reference-section" aria-labelledby="clear-data">
        <h2 id="clear-data">Limpar a demonstração</h2>
        <p>Você pode voltar ao estado inicial e remover o perfil, as lições salvas e as preferências.</p>
        <button type="button" className="button secondary" onClick={() => {
          setDeleted(false);
          confirmation.current?.showModal();
        }}>Limpar dados locais</button>
        <dialog ref={confirmation} className="confirm-dialog" aria-labelledby="confirm-title" aria-describedby="confirm-description">
          <h3 id="confirm-title">Limpar os dados deste navegador?</h3>
          <p id="confirm-description">O perfil de demonstração, as preferências e as lições salvas serão removidos.</p>
          <form method="dialog" className="check-row">
            <button type="submit" className="button secondary">Cancelar</button>
            <button type="submit" className="button primary" onClick={() => {
              setDemo(initialDemo);
              setDeleted(true);
            }}>Confirmar limpeza</button>
          </form>
        </dialog>
        <p role="status">{deleted ? "Dados da demonstração limpos." : ""}</p>
      </section>
    </div>
  );
}
