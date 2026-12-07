import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "../icons";

export const metadata: Metadata = { title: "Área docente" };

const students = [
  { name: "Ana Ribeiro", progress: [75, 33, 0] },
  { name: "Caio Alves", progress: [50, 33, 33] },
  { name: "Lia Santos", progress: [100, 67, 33] },
];

export default function Educator() {
  return (
    <div className="reference-page">
      <Link href="/" className="back-link"><Icon name="back" size={17} /> Voltar às trilhas</Link>
      <h1>Área docente</h1>
      <p className="page-description">Acompanhe o progresso e as dificuldades de uma turma de exemplo.</p>

      <section aria-labelledby="students-title" className="reference-section">
        <h2 id="students-title">Progresso nas trilhas</h2>
        <table className="student-table">
          <thead><tr><th scope="col">Estudante</th><th scope="col">HTML semântico</th><th scope="col">WAI-ARIA</th><th scope="col">Foco</th></tr></thead>
          <tbody>{students.map(({ name, progress }) => (
            <tr key={name}><th scope="row">{name}</th>{progress.map((value, index) => <td key={index}>{value}%</td>)}</tr>
          ))}</tbody>
        </table>
      </section>

      <section aria-labelledby="patterns-title" className="reference-section">
        <h2 id="patterns-title">Erros mais frequentes</h2>
        <ol className="error-list"><li>Botão sem nome acessível</li><li>Página sem uma região principal</li><li>Ordem de foco alterada por <code>tabindex</code></li></ol>
      </section>
    </div>
  );
}
