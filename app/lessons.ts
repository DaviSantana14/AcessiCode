export const tracks = [
  { id: "html", title: "HTML semântico", icon: "code", description: "Dê significado à estrutura das suas páginas.", total: 4, sampleDone: 1 },
  { id: "aria", title: "Fundamentos de WAI-ARIA", icon: "aria", description: "Dê nomes claros aos controles da interface.", total: 3, sampleDone: 0 },
  { id: "foco", title: "Gerenciamento de foco", icon: "focus", description: "Crie interfaces que funcionam pelo teclado.", total: 3, sampleDone: 0 },
] as const;

export type TrackId = (typeof tracks)[number]["id"];

export const lessons = {
  html: {
    title: "Estruture uma página",
    number: 2,
    time: 8,
    description: "Use elementos semânticos para que leitores de tela possam navegar pelas regiões de uma página.",
    instruction: "Troque o <div> que envolve o título e o texto por <main>. Lembre-se de alterar a abertura e o fechamento.",
    starter: `<header>Biblioteca do campus</header>\n\n<div id="conteudo">\n  <h1>Acervo digital</h1>\n  <p>Consulte livros e materiais de estudo.</p>\n  <button>Ver catálogo</button>\n</div>\n\n<footer>Universidade</footer>`,
    selector: "main > h1",
    issue: "O conteúdo principal está sem uma região semântica.",
    impact: "Quem usa um leitor de tela pode ter dificuldade para pular direto para o conteúdo principal.",
    target: /<(?:div|main)\b/i,
  },
  aria: {
    title: "Dê um nome ao botão",
    number: 1,
    time: 6,
    description: "Use um nome acessível para descrever a ação de um botão que só tem um símbolo.",
    instruction: 'Adicione aria-label="Buscar livros" ao botão de busca.',
    starter: `<main>\n  <h1>Acervo digital</h1>\n  <button><span aria-hidden="true">⌕</span></button>\n</main>`,
    selector: 'button[aria-label="Buscar livros"]',
    issue: "O botão de busca está sem um nome acessível.",
    impact: "O leitor de tela pode anunciar apenas “botão”, sem indicar o que acontece ao ativá-lo.",
    target: /<button\b/i,
  },
  foco: {
    title: "Organize a ordem do foco",
    number: 1,
    time: 7,
    description: "Faça os controles receberem foco na mesma ordem em que aparecem na página.",
    instruction: "Remova o tabindex positivo do botão Reservar livro para que o foco siga a ordem do HTML.",
    starter: `<main>\n  <h1>Acervo digital</h1>\n  <button>Ver catálogo</button>\n  <button tabindex="1">Reservar livro</button>\n</main>`,
    selector: null,
    issue: "O botão Reservar livro recebe foco antes do primeiro botão.",
    impact: "Ao navegar com Tab, uma pessoa pode chegar à segunda ação antes de conhecer a primeira.",
    target: /<button[^>]*tabindex/i,
  },
} satisfies Record<TrackId, {
  title: string;
  number: number;
  time: number;
  description: string;
  instruction: string;
  starter: string;
  selector: string | null;
  issue: string;
  impact: string;
  target: RegExp;
}>;
