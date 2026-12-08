export const tracks = [
  { id: "html", title: "HTML semântico", icon: "code", description: "Dê significado à estrutura das suas páginas." },
  { id: "aria", title: "Fundamentos de WAI-ARIA", icon: "aria", description: "Dê nomes e estados claros aos controles." },
  { id: "foco", title: "Gerenciamento de foco", icon: "focus", description: "Crie interfaces que funcionam pelo teclado." },
] as const;

export type TrackId = (typeof tracks)[number]["id"];

export type Rule = {
  id: string;
  selector?: string;
  target: RegExp;
  issue: string;
  impact: string;
  criterion: string;
  reference: string;
};

export type Lesson = {
  id: string;
  track: TrackId;
  title: string;
  time: number;
  description: string;
  instruction: string;
  starter: string;
  example: [before: string, after: string];
  rules: Rule[];
  css?: string;
};

export const lessons: Lesson[] = [
  {
    id: "estrutura", track: "html", title: "Estruture uma página", time: 8,
    description: "Use regiões semânticas para facilitar a navegação pelo conteúdo.",
    instruction: "Troque o <div> que envolve o título e o texto por <main>. Altere a abertura e o fechamento.",
    starter: '<header>Biblioteca do campus</header>\n\n<div id="conteudo">\n  <h1>Acervo digital</h1>\n  <p>Consulte livros e materiais de estudo.</p>\n  <button>Ver catálogo</button>\n</div>\n\n<footer>Universidade</footer>',
    example: ["<div>\n  <h1>Acervo digital</h1>\n</div>", "<main>\n  <h1>Acervo digital</h1>\n</main>"],
    rules: [{
      id: "regiao-principal", selector: "main > h1", target: /<(?:main|div)\b/i,
      issue: "O conteúdo do exercício está sem uma região principal completa.",
      impact: "Quem usa um leitor de tela pode ter dificuldade para pular direto para o conteúdo principal.",
      criterion: "1.3.1", reference: "info-and-relationships",
    }],
  },
  {
    id: "rotulo", track: "html", title: "Associe um rótulo ao campo", time: 7,
    description: "Ligue o texto de um rótulo ao campo correspondente.",
    instruction: 'Troque o <span> por <label for="busca"> e mantenha o id="busca" no campo.',
    starter: '<main>\n  <h1>Acervo digital</h1>\n  <span>Título do livro</span>\n  <input id="busca" type="text">\n</main>',
    example: ['<span>Título do livro</span>\n<input id="busca">', '<label for="busca">Título do livro</label>\n<input id="busca">'],
    rules: [{
      id: "campo-sem-rotulo", selector: 'label[for="busca"]', target: /<(?:span|label)\b/i,
      issue: "O campo está sem um rótulo associado.",
      impact: "Ao chegar ao campo, uma pessoa pode ouvir apenas o tipo de controle, sem saber o que informar.",
      criterion: "1.3.1", reference: "info-and-relationships",
    }],
  },
  {
    id: "nome", track: "aria", title: "Dê um nome ao botão", time: 6,
    description: "Use um nome acessível para descrever um botão que apresenta apenas um símbolo.",
    instruction: 'Adicione aria-label="Buscar livros" ao botão de busca.',
    starter: '<main>\n  <h1>Acervo digital</h1>\n  <button><span aria-hidden="true">⌕</span></button>\n</main>',
    example: ['<button><span aria-hidden="true">⌕</span></button>', '<button aria-label="Buscar livros">\n  <span aria-hidden="true">⌕</span>\n</button>'],
    rules: [{
      id: "botao-sem-nome", selector: 'button[aria-label="Buscar livros"]', target: /<button\b/i,
      issue: "O botão de busca está sem o nome acessível pedido no exercício.",
      impact: "O leitor de tela pode anunciar apenas “botão”, sem indicar a ação disponível.",
      criterion: "4.1.2", reference: "name-role-value",
    }],
  },
  {
    id: "estado", track: "aria", title: "Informe o estado de um botão", time: 7,
    description: "Comunique o estado de um botão que alterna entre marcado e desmarcado.",
    instruction: 'Adicione aria-pressed="true" ao botão Favoritar para representar o estado marcado deste exemplo.',
    starter: '<main>\n  <h1>Acervo digital</h1>\n  <button>Favoritar</button>\n</main>',
    example: ["<button>Favoritar</button>", '<button aria-pressed="true">Favoritar</button>'],
    rules: [{
      id: "estado-ausente", selector: 'button[aria-pressed="true"]', target: /<button\b/i,
      issue: "O estado marcado do botão está ausente.",
      impact: "Uma pessoa pode ouvir o nome do botão sem saber se o livro já foi favoritado.",
      criterion: "4.1.2", reference: "name-role-value",
    }],
  },
  {
    id: "ordem", track: "foco", title: "Organize a ordem do foco", time: 7,
    description: "Faça os controles receberem foco na mesma ordem em que aparecem na página.",
    instruction: "Remova o tabindex positivo do botão Reservar livro para seguir a ordem do HTML.",
    starter: '<main>\n  <h1>Acervo digital</h1>\n  <button>Ver catálogo</button>\n  <button tabindex="1">Reservar livro</button>\n</main>',
    example: ['<button tabindex="1">Reservar livro</button>', "<button>Reservar livro</button>"],
    rules: [{
      id: "ordem-do-foco", target: /tabindex/i,
      issue: "A sequência esperada dos dois botões está interrompida.",
      impact: "Ao navegar com Tab, uma pessoa pode chegar à segunda ação antes de conhecer a primeira.",
      criterion: "2.4.3", reference: "focus-order",
    }],
  },
  {
    id: "indicador", track: "foco", title: "Mostre onde está o foco", time: 8,
    description: "Use CSS para manter um indicador de foco visível ao navegar pelo teclado.",
    instruction: "No editor CSS, troque outline: none por outline: 3px solid #2058a7. Use Tab na prévia para conferir.",
    starter: "<main>\n  <h1>Acervo digital</h1>\n  <button>Ver catálogo</button>\n</main>",
    css: "button:focus-visible {\n  outline: none;\n}",
    example: ["button:focus-visible { outline: none; }", "button:focus-visible { outline: 3px solid #2058a7; }"],
    rules: [{
      id: "foco-invisivel", target: /outline\s*:/i,
      issue: "O CSS ainda não contém o indicador de foco pedido no exercício.",
      impact: "Sem um indicador visível, quem usa teclado pode perder de vista o controle que será ativado.",
      criterion: "2.4.7", reference: "focus-visible",
    }],
  },
];

export const lessonUrl = (lesson: Lesson) => `/playground?trilha=${lesson.track}&licao=${lesson.id}`;
