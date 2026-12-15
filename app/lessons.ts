export const tracks = [
  {
    id: "html",
    title: "HTML Semântico",
    icon: "code",
    description: "Dê significado à estrutura das suas páginas.",
    lessonsCount: 8,
    duration: "~1h30",
    topics: "Tags semânticas (main, section, header, nav), títulos, alt e labels.",
  },
  {
    id: "aria",
    title: "Fundamentos de WAI-ARIA",
    icon: "aria",
    description: "Dê nomes e estados claros aos controles.",
    lessonsCount: 6,
    duration: "~1h15",
    topics: "Primeira regra do ARIA, aria-label/aria-labelledby, roles e estados.",
  },
  {
    id: "foco",
    title: "Gerenciamento de Foco",
    icon: "focus",
    description: "Crie interfaces que funcionam pelo teclado.",
    lessonsCount: 6,
    duration: "~1h20",
    topics: "Tab/Shift+Tab, foco visível, Enter/Space e Esc.",
  },
  {
    id: "formularios",
    title: "Formulários Acessíveis",
    icon: "aria",
    description: "Ajude todas as pessoas a preencher, validar e enviar formulários.",
    lessonsCount: 6,
    duration: "~1h20",
    topics: "Rótulos, erros, fieldset e legend, campos obrigatórios, autocomplete e validação.",
  },
  {
    id: "componentes",
    title: "Componentes Interativos",
    icon: "layout",
    description: "Construa controles complexos com semântica, estados e teclado.",
    lessonsCount: 6,
    duration: "~1h30",
    topics: "Tabs, accordion, modal, menu, tooltip e padrões de componentes.",
  },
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
  concept?: string;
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
  {
    id: "navegacao", track: "html", title: "Crie uma navegação semântica", time: 10,
    description: "Use uma região de navegação para agrupar links importantes.",
    instruction: "Troque a abertura e o fechamento da <div> por <nav>.",
    starter: '<header>Biblioteca do campus</header>\n<main>\n  <div>\n    <a href="#inicio">Início</a>\n    <a href="#catalogo">Catálogo</a>\n  </div>\n  <h1 id="inicio">Acervo digital</h1>\n  <section id="catalogo"><h2>Livros disponíveis</h2></section>\n</main>',
    example: ["<div>\n  <a href=\"#catalogo\">Catálogo</a>\n</div>", "<nav>\n  <a href=\"#catalogo\">Catálogo</a>\n</nav>"],
    rules: [{
      id: "navegacao-sem-nav", selector: 'nav a[href="#catalogo"]', target: /<(?:nav|div)\b/i,
      issue: "Os links principais não estão agrupados em uma região de navegação.",
      impact: "Uma pessoa usuária pode não reconhecer rapidamente onde ficam os links de navegação.",
      criterion: "1.3.1", reference: "info-and-relationships",
    }],
  },
  {
    id: "secoes", track: "html", title: "Organize o conteúdo em seções", time: 11,
    description: "Use section para dividir assuntos relacionados dentro do conteúdo.",
    instruction: "Transforme o <div> do catálogo em <section> e mantenha o título interno.",
    starter: '<main>\n  <h1>Acervo digital</h1>\n  <div>\n    <h2>Livros disponíveis</h2>\n    <p>Confira os títulos recentes.</p>\n  </div>\n</main>',
    example: ["<div>\n  <h2>Livros disponíveis</h2>\n</div>", "<section>\n  <h2>Livros disponíveis</h2>\n</section>"],
    rules: [{
      id: "secao-sem-section", selector: "main section h2", target: /<(?:section|div)\b/i,
      issue: "Uma parte temática do conteúdo não usa uma seção semântica.",
      impact: "Os agrupamentos do conteúdo podem ficar confusos para navegação por títulos e regiões.",
      criterion: "1.3.1", reference: "info-and-relationships",
    }],
  },
  {
    id: "titulos", track: "html", title: "Defina uma hierarquia de títulos", time: 12,
    description: "Use títulos em níveis coerentes para representar a estrutura da página.",
    instruction: "Troque o segundo título de <h3> para <h2>.",
    starter: '<main>\n  <h1>Acervo digital</h1>\n  <h3>Livros disponíveis</h3>\n  <p>Confira os títulos recentes.</p>\n  <h3>Novidades</h3>\n</main>',
    example: ["<h3>Livros disponíveis</h3>", "<h2>Livros disponíveis</h2>"],
    rules: [{
      id: "titulo-incoerente", selector: "main h2", target: /<h2\b/i,
      issue: "A hierarquia de títulos não inclui o nível esperado.",
      impact: "Quem navega por títulos pode não compreender a organização dos assuntos.",
      criterion: "1.3.1", reference: "headings",
    }],
  },
  {
    id: "imagem-alternativa", track: "html", title: "Descreva uma imagem", time: 11,
    description: "Forneça um texto alternativo que explique o conteúdo relevante da imagem.",
    instruction: 'Adicione alt="Estudantes lendo na biblioteca" à imagem.',
    starter: '<main>\n  <h1>Biblioteca</h1>\n  <img src="#biblioteca">\n</main>',
    example: ['<img src="#biblioteca">', '<img src="#biblioteca" alt="Estudantes lendo na biblioteca">'],
    rules: [{
      id: "imagem-sem-alt", selector: 'img[alt="Estudantes lendo na biblioteca"]', target: /<img\b/i,
      issue: "A imagem não possui o texto alternativo solicitado.",
      impact: "Uma pessoa que não enxerga pode não entender o conteúdo da imagem.",
      criterion: "1.1.1", reference: "text-alternatives",
    }],
  },
  {
    id: "botao-sem-texto", track: "html", title: "Nomeie ações visuais", time: 10,
    description: "Garanta que controles com ícones tenham um nome compreensível.",
    instruction: "Remova aria-hidden do texto do botão ou substitua o ícone por um texto visível.",
    starter: '<main>\n  <h1>Acervo digital</h1>\n  <button><span aria-hidden="true">Excluir</span></button>\n</main>',
    example: ['<button><span aria-hidden="true">Excluir</span></button>', "<button>Excluir</button>"],
    rules: [{
      id: "nome-apenas-iconico", selector: "button:not([aria-hidden])", target: /aria-hidden=["']true["']/i,
      issue: "O nome visível da ação está oculto da árvore de acessibilidade.",
      impact: "O leitor de tela pode anunciar o botão sem informar qual ação ele executa.",
      criterion: "2.5.3", reference: "label-in-name",
    }],
  },
  {
    id: "lista", track: "html", title: "Use listas para itens relacionados", time: 10,
    description: "Agrupe conjuntos de itens relacionados com elementos de lista semânticos.",
    instruction: "Troque os <div> que envolvem os serviços por uma <ul> e use <li> em cada item.",
    starter: '<main>\n  <h1>Serviços</h1>\n  <div><div>Emprestar livro</div><div>Renovar reserva</div></div>\n</main>',
    example: ["<div>\n  <div>Emprestar livro</div>\n</div>", "<ul>\n  <li>Emprestar livro</li>\n  <li>Renovar reserva</li>\n</ul>"],
    rules: [{
      id: "lista-sem-ul", selector: "main ul li", target: /<ul\b/i,
      issue: "Os itens relacionados não estão marcados como uma lista.",
      impact: "O leitor de tela não consegue anunciar a quantidade e a posição dos itens.",
      criterion: "1.3.1", reference: "info-and-relationships",
    }],
  },
  {
    id: "nome-aria-labelled", track: "aria", title: "Associe nome por aria-labelledby", time: 11,
    description: "Conecte um controle existente a um elemento de texto usado como nome.",
    instruction: 'Adicione aria-labelledby="titulo-busca" ao campo de busca.',
    starter: '<main>\n  <h2 id="titulo-busca">Buscar no acervo</h2>\n  <input id="busca" type="search">\n</main>',
    example: ['<input id="busca" type="search">', '<input id="busca" type="search" aria-labelledby="titulo-busca">'],
    rules: [{
      id: "aria-labelledby-ausente", selector: 'input[aria-labelledby="titulo-busca"]', target: /aria-labelledby/i,
      issue: "O campo não está associado ao texto que deve nomeá-lo.",
      impact: "Uma pessoa pode chegar ao campo sem saber qual busca está fazendo.",
      criterion: "4.1.2", reference: "name-role-value",
    }],
  },
  {
    id: "primeira-regra-aria", track: "aria", title: "Aplique a primeira regra do ARIA", time: 12,
    description: "Prefira recursos HTML nativos antes de adicionar ARIA.",
    instruction: "Substitua o div com role=button por um elemento button.",
    starter: '<main>\n  <h1>Acervo digital</h1>\n  <div role="button">Reservar livro</div>\n</main>',
    example: ['<div role="button">Reservar livro</div>', "<button>Reservar livro</button>"],
    rules: [{
      id: "button-nativo-ausente", selector: "main > button", target: /<button\b/i,
      issue: "Um controle que pode usar HTML nativo foi implementado com ARIA.",
      impact: "O controle pode perder comportamento de teclado ou estados fornecidos nativamente.",
      criterion: "4.1.2", reference: "name-role-value",
    }],
  },
  {
    id: "role-estado", track: "aria", title: "Use roles e estados com coerência", time: 12,
    description: "Informe que uma região é uma caixa de mensagem e seu estado atual.",
    instruction: 'Adicione role="status" e aria-live="polite" ao aviso.',
    starter: '<main>\n  <h1>Acervo digital</h1>\n  <div>Livro reservado com sucesso.</div>\n</main>',
    example: ["<div>Livro reservado com sucesso.</div>", '<div role="status" aria-live="polite">Livro reservado com sucesso.</div>'],
    rules: [{
      id: "status-ausente", selector: 'div[role="status"][aria-live="polite"]', target: /role=["']status["']/i,
      issue: "A mensagem de sucesso não foi definida como uma região de status.",
      impact: "A pessoa pode não receber uma atualização dinâmica anunciada pelo leitor de tela.",
      criterion: "4.1.3", reference: "status-messages",
    }],
  },
  {
    id: "expanded", track: "aria", title: "Informe quando um painel está expandido", time: 12,
    description: "Use aria-expanded para comunicar a abertura de conteúdo adicional.",
    instruction: 'Adicione aria-expanded="true" ao botão Detalhes do livro.',
    starter: '<main>\n  <h1>Acervo digital</h1>\n  <button>Detalhes do livro</button>\n  <p>Disponível para empréstimo.</p>\n</main>',
    example: ["<button>Detalhes do livro</button>", '<button aria-expanded="true">Detalhes do livro</button>'],
    rules: [{
      id: "expanded-ausente", selector: 'button[aria-expanded="true"]', target: /aria-expanded/i,
      issue: "O botão não informa se o painel associado está aberto.",
      impact: "A pessoa pode ativar o botão sem saber que o conteúdo já foi expandido.",
      criterion: "4.1.2", reference: "name-role-value",
    }],
  },
  {
    id: "enter-space", track: "foco", title: "Ative controles por Enter e Espaço", time: 10,
    description: "Use elementos nativos que já implementam ativação pelo teclado.",
    instruction: "Substitua o <div tabindex=\"0\"> por um <button>.",
    starter: '<main>\n  <h1>Acervo digital</h1>\n  <div tabindex="0">Confirmar reserva</div>\n</main>',
    example: ['<div tabindex="0">Confirmar reserva</div>', "<button>Confirmar reserva</button>"],
    rules: [{
      id: "controle-nao-nativo", selector: "main > button", target: /<button\b/i,
      issue: "A ação não usa um botão nativo com ativação por teclado.",
      impact: "Enter e Espaço podem não funcionar de forma consistente.",
      criterion: "2.1.1", reference: "keyboard",
    }],
  },
  {
    id: "esc", track: "foco", title: "Permita sair de um modo com Esc", time: 11,
    description: "Ofereça uma forma clara de fechar interfaces temporárias.",
    instruction: 'Substitua a marcação por um botão de fechar identificado com aria-label="Fechar detalhes".',
    starter: '<main>\n  <h1>Detalhes do livro</h1>\n  <span>Fechar</span>\n</main>',
    example: ['<span>Fechar</span>', '<button aria-label="Fechar detalhes">Fechar</button>'],
    rules: [{
      id: "fechar-sem-botao", selector: 'button[aria-label="Fechar detalhes"]', target: /aria-label=["']Fechar detalhes["']/i,
      issue: "A ação de fechar não possui um controle acessível e focável.",
      impact: "Uma pessoa usando o teclado pode não conseguir sair da interface temporária.",
      criterion: "2.1.2", reference: "no-keyboard-trap",
    }],
  },
  {
    id: "tab-shift-tab", track: "foco", title: "Navegue com Tab e Shift+Tab", time: 12,
    description: "Evite remover o foco do fluxo normal da navegação.",
    instruction: "Remova o atributo tabindex=\"-1\" do botão Reservar.",
    starter: '<main>\n  <h1>Acervo digital</h1>\n  <button tabindex="-1">Reservar</button>\n  <button>Cancelar</button>\n</main>',
    example: ['<button tabindex="-1">Reservar</button>', "<button>Reservar</button>"],
    rules: [{
      id: "tabindex-negativo", selector: "button:not([tabindex])", target: /tabindex=["']-1["']/i,
      issue: "Um controle principal foi retirado da sequência de navegação por Tab.",
      impact: "A ação pode ficar impossível de alcançar usando Tab e Shift+Tab.",
      criterion: "2.1.1", reference: "keyboard",
    }],
  },
  {
    id: "foco-programatico", track: "foco", title: "Gerencie o foco após uma ação", time: 12,
    description: "Leve o foco ao conteúdo novo ou ao controle que confirma uma alteração.",
    instruction: 'Adicione tabindex="-1" ao título da confirmação para permitir receber foco.',
    starter: '<main>\n  <h1>Reserva confirmada</h1>\n  <button>Voltar ao catálogo</button>\n</main>',
    example: ["<h1>Reserva confirmada</h1>", '<h1 tabindex="-1">Reserva confirmada</h1>'],
    rules: [{
      id: "titulo-sem-foco", selector: 'h1[tabindex="-1"]', target: /<h1[^>]*tabindex=["']-1["']/i,
      issue: "O título da confirmação não está preparado para receber foco programático.",
      impact: "Após a ação, o leitor de tela pode não anunciar a nova situação da página.",
      criterion: "2.4.3", reference: "focus-order",
    }],
  },
  {
    id: "rotulo-visivel", track: "formularios", title: "Associe rótulos visíveis", time: 10,
    description: "Faça o texto visível funcionar como nome programático do campo.",
    instruction: 'Transforme o <span> em <label for="email"> e mantenha o id="email" no campo.',
    starter: '<main>\n  <h1>Cadastro</h1>\n  <span>E-mail</span>\n  <input id="email" type="text">\n</main>',
    example: ['<span>E-mail</span>\n<input id="email">', '<label for="email">E-mail</label>\n<input id="email" type="text">'],
    rules: [{
      id: "rotulo-formulario-ausente", selector: 'label[for="email"]', target: /<(?:label|span)\b/i,
      issue: "O campo de e-mail não tem um rótulo associado.",
      impact: "A pessoa pode não saber qual informação fornecer ao chegar ao campo.",
      criterion: "1.3.1", reference: "labels-or-instructions",
    }],
  },
  {
    id: "campo-obrigatorio", track: "formularios", title: "Informe campos obrigatórios", time: 11,
    description: "Comunique a obrigatoriedade tanto visual quanto programaticamente.",
    instruction: 'Adicione required ao campo de nome.',
    starter: '<main>\n  <h1>Cadastro</h1>\n  <label for="nome">Nome completo</label>\n  <input id="nome" type="text">\n</main>',
    example: ['<input id="nome" type="text">', '<input id="nome" type="text" required>'],
    rules: [{
      id: "obrigatorio-ausente", selector: 'input#nome[required]', target: /\brequired\b/i,
      issue: "O campo obrigatório não informa essa exigência.",
      impact: "Uma pessoa pode concluir o formulário e descobrir tarde demais que deixou um campo sem preencher.",
      criterion: "3.3.2", reference: "labels-or-instructions",
    }],
  },
  {
    id: "grupo-campos", track: "formularios", title: "Agrupe campos relacionados", time: 12,
    description: "Use fieldset e legend para explicar a relação entre opções.",
    instruction: 'Troque <div> por <fieldset> e o <strong> por <legend>.',
    starter: '<main>\n  <h1>Preferências</h1>\n  <div>\n    <strong>Receber novidades</strong>\n    <input id="novidades" type="checkbox">\n    <label for="novidades">Por e-mail</label>\n  </div>\n</main>',
    example: ["<div>\n  <strong>Receber novidades</strong>", "<fieldset>\n  <legend>Receber novidades</legend>"],
    rules: [{
      id: "grupo-formulario-ausente", selector: "fieldset legend", target: /<(?:fieldset|div)\b/i,
      issue: "O grupo de campos não tem uma legenda semântica.",
      impact: "As opções podem ser anunciadas sem contexto suficiente.",
      criterion: "1.3.1", reference: "grouping",
    }],
  },
  {
    id: "erro-descrito", track: "formularios", title: "Descreva erros junto ao campo", time: 13,
    description: "Associe uma mensagem de erro ao campo que precisa de correção.",
    instruction: 'Adicione aria-describedby="erro-email" e aria-invalid="true" ao campo.',
    starter: '<main>\n  <label for="email">E-mail</label>\n  <input id="email" type="text">\n  <p id="erro-email">Digite um e-mail válido.</p>\n</main>',
    example: ['<input id="email" type="text">', '<input id="email" type="text" aria-describedby="erro-email" aria-invalid="true">'],
    rules: [{
      id: "erro-nao-associado", selector: 'input[aria-describedby="erro-email"][aria-invalid="true"]', target: /aria-describedby|aria-invalid/i,
      issue: "A mensagem de erro não está associada ao campo.",
      impact: "A pessoa pode corrigir o formulário sem entender por que o valor é inválido.",
      criterion: "3.3.1", reference: "error-identification",
    }],
  },
  {
    id: "autocomplete", track: "formularios", title: "Use autocomplete em dados pessoais", time: 10,
    description: "Ajude tecnologias assistivas e navegadores a identificar dados conhecidos.",
    instruction: 'Adicione autocomplete="name" ao campo Nome.',
    starter: '<main>\n  <label for="nome">Nome</label>\n  <input id="nome" type="text">\n</main>',
    example: ['<input id="nome" type="text">', '<input id="nome" type="text" autocomplete="name">'],
    rules: [{
      id: "autocomplete-ausente", selector: 'input[autocomplete="name"]', target: /autocomplete/i,
      issue: "O campo de nome não informa seu propósito ao navegador.",
      impact: "Preenchimento automático e suporte assistivo podem ficar indisponíveis.",
      criterion: "1.3.5", reference: "identify-input-purpose",
    }],
  },
  {
    id: "validacao-inline", track: "formularios", title: "Valide com mensagem acionável", time: 13,
    description: "Explique como corrigir um erro em vez de apenas indicar que algo falhou.",
    instruction: 'Transforme a mensagem em <p role="alert"> e inclua uma ação clara.',
    starter: '<main>\n  <label for="senha">Senha</label>\n  <input id="senha" type="text">\n  <p>Senha inválida.</p>\n</main>',
    example: ["<p>Senha inválida.</p>", '<p role="alert">Use ao menos 8 caracteres na senha.</p>'],
    rules: [{
      id: "erro-nao-acionavel", selector: 'p[role="alert"]', target: /role=["']alert["']/i,
      issue: "A mensagem de validação não é anunciada nem orienta a correção.",
      impact: "A pessoa pode saber que houve falha sem compreender a ação necessária.",
      criterion: "3.3.3", reference: "error-suggestion",
    }],
  },
  {
    id: "tabs", track: "componentes", title: "Crie abas acessíveis", time: 12,
    description: "Use roles, estados selecionados e associação entre aba e painel.",
    instruction: 'Adicione role="tab", aria-selected="true" e aria-controls="painel-1" à primeira aba.',
    starter: '<main>\n  <button>Visão geral</button>\n  <button>Detalhes</button>\n  <section id="painel-1"><h2>Visão geral</h2></section>\n</main>',
    example: ["<button>Visão geral</button>", '<button role="tab" aria-selected="true" aria-controls="painel-1">Visão geral</button>'],
    rules: [{
      id: "tab-sem-estados", selector: 'button[role="tab"][aria-selected="true"][aria-controls="painel-1"]', target: /role=["']tab["']/i,
      issue: "A aba não informa seu papel, seleção ou painel associado.",
      impact: "Uma pessoa pode não distinguir a aba ativa das demais opções.",
      criterion: "4.1.2", reference: "name-role-value",
    }],
  },
  {
    id: "accordion", track: "componentes", title: "Construa um accordion", time: 13,
    description: "Associe um botão expansor ao painel que ele controla.",
    instruction: 'Adicione aria-expanded="false" e aria-controls="detalhes" ao botão.',
    starter: '<main>\n  <button>Detalhes do curso</button>\n  <section id="detalhes"><p>Oito lições práticas.</p></section>\n</main>',
    example: ["<button>Detalhes do curso</button>", '<button aria-expanded="false" aria-controls="detalhes">Detalhes do curso</button>'],
    rules: [{
      id: "accordion-sem-estado", selector: 'button[aria-expanded="false"][aria-controls="detalhes"]', target: /aria-expanded|aria-controls/i,
      issue: "O controle não informa se o conteúdo está aberto ou fechado.",
      impact: "A pessoa pode ativar o accordion sem saber qual conteúdo será revelado.",
      criterion: "4.1.2", reference: "name-role-value",
    }],
  },
  {
    id: "modal", track: "componentes", title: "Implemente uma modal acessível", time: 15,
    description: "Identifique uma janela modal e mantenha foco e saída previsíveis.",
    instruction: 'Adicione role="dialog", aria-modal="true" e aria-labelledby="titulo-modal".',
    starter: '<main>\n  <h1>Catálogo</h1>\n  <div id="modal">\n    <h2 id="titulo-modal">Confirmar reserva</h2>\n    <button>Cancelar</button>\n  </div>\n</main>',
    example: ['<div id="modal">', '<div id="modal" role="dialog" aria-modal="true" aria-labelledby="titulo-modal">'],
    rules: [{
      id: "dialog-sem-semantica", selector: 'div[role="dialog"][aria-modal="true"]', target: /role=["']dialog["']|aria-modal/i,
      issue: "A janela temporária não foi identificada como modal.",
      impact: "Leitores de tela podem não anunciar o contexto ou isolar corretamente o conteúdo ao fundo.",
      criterion: "4.1.2", reference: "name-role-value",
    }],
  },
  {
    id: "menu", track: "componentes", title: "Aplique semântica a menus", time: 14,
    description: "Use roles apenas quando o padrão do componente exigir navegação em menu.",
    instruction: 'Transforme a lista em <ul role="menu"> e cada item em <li role="menuitem">.',
    starter: '<main>\n  <ul>\n    <li><button>Perfil</button></li>\n    <li><button>Configurações</button></li>\n  </ul>\n</main>',
    example: ["<ul>\n  <li><button>Perfil</button></li>", '<ul role="menu">\n  <li role="menuitem"><button>Perfil</button></li>'],
    rules: [{
      id: "menu-sem-roles", selector: 'ul[role="menu"] li[role="menuitem"]', target: /role=["']menu/i,
      issue: "O componente não informa o padrão de navegação de menu.",
      impact: "O usuário pode não antecipar teclas de navegação e estados do menu.",
      criterion: "4.1.2", reference: "name-role-value",
    }],
  },
  {
    id: "tooltip", track: "componentes", title: "Conecte um tooltip ao controle", time: 12,
    description: "Associe conteúdo complementar ao elemento que o acionará.",
    instruction: 'Adicione aria-describedby="ajuda-arquivo" ao botão.',
    starter: '<main>\n  <button>Informação</button>\n  <span id="ajuda-arquivo">O arquivo aceita até 10 MB.</span>\n</main>',
    example: ["<button>Informação</button>", '<button aria-describedby="ajuda-arquivo">Informação</button>'],
    rules: [{
      id: "tooltip-sem-descricao", selector: 'button[aria-describedby="ajuda-arquivo"]', target: /aria-describedby/i,
      issue: "O conteúdo explicativo não está associado ao controle.",
      impact: "A pessoa pode ativar o botão sem ouvir a informação adicional.",
      criterion: "4.1.2", reference: "name-role-value",
    }],
  },
  {
    id: "componente-teclado", track: "componentes", title: "Feche componentes pela tecla Esc", time: 13,
    description: "Inclua uma saída previsível em componentes temporários.",
    instruction: 'Adicione aria-label="Fechar janela" ao botão do modal.',
    starter: '<main>\n  <div role="dialog" aria-modal="true">\n    <h1>Confirmação</h1>\n    <button>X</button>\n  </div>\n</main>',
    example: ["<button>X</button>", '<button aria-label="Fechar janela">X</button>'],
    rules: [{
      id: "fechamento-sem-nome", selector: 'button[aria-label="Fechar janela"]', target: /aria-label=["']Fechar janela["']/i,
      issue: "O botão de fechar não tem um nome acessível.",
      impact: "A pessoa pode encontrar um controle de fechamento sem saber a ação que ele executa.",
      criterion: "4.1.2", reference: "name-role-value",
    }],
  },
];

const lessonOrder: Record<TrackId, string[]> = {
  html: [
    "estrutura", "navegacao", "secoes", "titulos", "rotulo",
    "lista", "imagem-alternativa", "botao-sem-texto",
  ],
  aria: [
    "primeira-regra-aria", "nome", "estado", "nome-aria-labelled",
    "expanded", "role-estado",
  ],
  foco: [
    "tab-shift-tab", "enter-space", "ordem", "indicador",
    "esc", "foco-programatico",
  ],
  formularios: [
    "rotulo-visivel", "campo-obrigatorio", "grupo-campos",
    "erro-descrito", "autocomplete", "validacao-inline",
  ],
  componentes: [
    "tabs", "accordion", "tooltip", "menu", "modal", "componente-teclado",
  ],
};

lessons.sort((first, second) => {
  const trackDifference = tracks.findIndex(({ id }) => id === first.track)
    - tracks.findIndex(({ id }) => id === second.track);
  if (trackDifference !== 0) return trackDifference;
  return lessonOrder[first.track].indexOf(first.id) - lessonOrder[first.track].indexOf(second.id);
});

export const lessonUrl = (lesson: Lesson) => `/playground?trilha=${lesson.track}&licao=${lesson.id}`;
