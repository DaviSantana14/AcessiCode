"use client";

import { useDemo } from "../platform";

export default function Preferences() {
  const { demo, setDemo } = useDemo();

  return (
    <div className="reference-page preferences-page">
      <h1>Preferências de acessibilidade</h1>
      <p className="page-description">As escolhas são aplicadas em toda a demonstração e guardadas neste navegador.</p>
      <fieldset className="preference-list">
        <legend>Ajustes de uso</legend>
        <label>
          <input type="checkbox" checked={demo.preferences.contrast} aria-labelledby="contrast-label" aria-describedby="contrast-description"
            onChange={(event) => {
              const contrast = event.target.checked;
              setDemo((state) => ({ ...state, preferences: { ...state.preferences, contrast } }));
            }} />
          <span><strong id="contrast-label">Alto contraste</strong><span id="contrast-description">Aumenta o contraste do texto, do foco e dos controles.</span></span>
        </label>
        <label>
          <input type="checkbox" checked={demo.preferences.detailed} aria-labelledby="reader-label" aria-describedby="reader-description"
            onChange={(event) => {
              const detailed = event.target.checked;
              setDemo((state) => ({ ...state, preferences: { ...state.preferences, detailed } }));
            }} />
          <span><strong id="reader-label">Orientações para leitor de tela</strong><span id="reader-description">Mostra atalhos e torna mais detalhados os avisos do Playground.</span></span>
        </label>
      </fieldset>
    </div>
  );
}
