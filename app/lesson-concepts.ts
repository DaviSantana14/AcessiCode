import type { Lesson } from "./lessons";

export type LessonConcept = {
  explanation: string;
  example: string;
  commonMistake: string;
  checklist: string[];
};

export const lessonConcepts: Record<string, LessonConcept> = {
  estrutura: {
    explanation: "Use <main> para envolver o conteúdo principal e único daquela página. Cabeçalho do site, navegação e rodapé geralmente ficam fora dele. Um leitor de tela pode oferecer atalhos para landmarks, então essa escolha cria um caminho rápido até a tarefa central.",
    example: "<header>Biblioteca</header>\n<main>\n  <h1>Acervo digital</h1>\n  <p>Consulte livros e materiais.</p>\n</main>\n<footer>Universidade</footer>",
    commonMistake: "Trocar a div por main, mas deixar conteúdo que se repete em todas as páginas dentro dela ou criar mais de um main visível sem necessidade.",
    checklist: ["Há um único conteúdo principal identificável nesta página?", "Cabeçalho global, navegação e rodapé continuam fora do main?", "O main contém o título e a tarefa principal?"],
  },
  navegacao: {
    explanation: "O elemento <nav> marca um conjunto importante de links de navegação. Ele não deve envolver qualquer grupo de links: escolha-o para menus principais, navegação local ou outros conjuntos que ajudem a pessoa a se orientar. Mais de uma região nav pode receber nomes diferentes para distinguir seus propósitos.",
    example: '<nav aria-label="Acervo">\n  <a href="#inicio">Início</a>\n  <a href="#catalogo">Catálogo</a>\n</nav>',
    commonMistake: "Usar nav para cada grupo de links ou não explicar a finalidade quando existem várias regiões de navegação.",
    checklist: ["Os links formam uma navegação relevante?", "Os destinos dos links existem e fazem sentido?", "Se houver mais de um nav, cada um pode ser distinguido?"],
  },
  secoes: {
    explanation: "Use <section> para agrupar conteúdo relacionado que forma uma parte temática da página. Em geral, a seção deve ter um título que descreve o tema. Para um agrupamento usado apenas para layout, prefira uma div: section não é uma substituição automática para toda div.",
    example: '<section aria-labelledby="livros-titulo">\n  <h2 id="livros-titulo">Livros disponíveis</h2>\n  <p>Confira os títulos recentes.</p>\n</section>',
    commonMistake: "Transformar divs decorativas em sections sem título ou sem uma relação temática clara.",
    checklist: ["O conteúdo da seção trata de um mesmo assunto?", "Há um título que identifica esse assunto?", "Uma div simples seria mais apropriada por ser só apresentação?"],
  },
  titulos: {
    explanation: "Títulos HTML formam o sumário da página. Use h1 para o assunto principal e níveis seguintes para subtópicos; a hierarquia deve refletir as relações entre assuntos, não o tamanho visual desejado. CSS controla a aparência, enquanto h1–h6 comunicam estrutura.",
    example: "<h1>Acervo digital</h1>\n<h2>Livros disponíveis</h2>\n<h3>Literatura brasileira</h3>\n<h2>Novidades</h2>",
    commonMistake: "Pular de h1 para h3 apenas para obter uma fonte menor, ou escolher o nível do título com base no estilo.",
    checklist: ["Os títulos descrevem o conteúdo que vem depois?", "Os níveis mostram corretamente assunto e subtópicos?", "O estilo visual foi separado da hierarquia semântica?"],
  },
  rotulo: {
    explanation: "Um campo precisa de um nome persistente que diga o que deve ser informado. O <label> visível pode apontar para o campo pelo atributo for, cujo valor deve ser idêntico ao id do controle. Associar o rótulo também aumenta a área clicável e ajuda tecnologias assistivas a anunciar o campo.",
    example: '<label for="busca">Título do livro</label>\n<input id="busca" type="text">',
    commonMistake: "Usar texto visual ao lado do campo sem associação, ou repetir um id em vários elementos.",
    checklist: ["O campo tem um label visível?", "O for do label corresponde exatamente ao id do campo?", "Cada id é único na página?"],
  },
  lista: {
    explanation: "Quando itens são um conjunto relacionado, <ul> representa uma lista sem ordem obrigatória e <ol> uma sequência em que a ordem importa. Cada item deve estar em um <li>. Leitores de tela podem anunciar que há uma lista, quantos itens contém e a posição atual.",
    example: "<ul>\n  <li>Emprestar livro</li>\n  <li>Renovar reserva</li>\n</ul>",
    commonMistake: "Criar listas com divs e quebras de linha, ou escolher ul quando a ordem dos passos é essencial.",
    checklist: ["Os itens pertencem a um conjunto?", "A ordem é ou não significativa?", "Cada item está dentro de um li?"],
  },
  "imagem-alternativa": {
    explanation: "O atributo alt fornece uma alternativa textual quando a imagem comunica informação. Descreva o propósito no contexto, não cada detalhe visual. Uma imagem decorativa que não acrescenta informação deve usar alt vazio (alt=\"\") para ser ignorada; não omita o atributo.",
    example: '<img src="leitura.jpg" alt="Estudantes lendo na biblioteca">\n<img src="ornamento.svg" alt="">',
    commonMistake: "Escrever 'imagem de' em todos os textos, copiar o nome do arquivo ou descrever uma imagem decorativa como se fosse conteúdo.",
    checklist: ["A imagem transmite informação ou é decorativa?", "O alt comunica o mesmo propósito relevante no contexto?", "A imagem decorativa tem alt vazio, não atributo ausente?"],
  },
  "botao-sem-texto": {
    explanation: "O nome acessível comunica a finalidade de um controle. Um botão com texto visível normalmente já tem seu nome; um ícone sem texto precisa de uma alternativa, por exemplo aria-label. aria-hidden remove o conteúdo da árvore de acessibilidade, portanto não o aplique ao único texto que nomeia o botão.",
    example: '<button aria-label="Excluir livro">\n  <svg aria-hidden="true">...</svg>\n</button>',
    commonMistake: "Ocultar o texto útil com aria-hidden sem fornecer outro nome, ou usar um nome genérico como 'botão'.",
    checklist: ["O nome identifica a ação, não apenas a aparência?", "O texto usado como nome não está oculto?", "Ícones decorativos estão ocultos sem apagar o nome do controle?"],
  },
  nome: {
    explanation: "Um botão formado apenas por um símbolo, como uma lupa, não tem um nome útil se o símbolo não tiver texto. aria-label pode fornecer um nome curto e específico. Se existe texto visível, prefira mantê-lo como fonte do nome para que o que a pessoa vê corresponda ao que a tecnologia assistiva anuncia.",
    example: '<button aria-label="Buscar livros">\n  <span aria-hidden="true">⌕</span>\n</button>',
    commonMistake: "Colocar aria-label em controles que já têm um texto correto e acabar substituindo o nome visível por outro diferente.",
    checklist: ["Uma pessoa que não vê o ícone entende a ação?", "O nome é específico e conciso?", "O nome anunciado corresponde ao texto visível, quando houver?"],
  },
  estado: {
    explanation: "Um botão alternável mantém um estado ligado/desligado, além do nome e da função. aria-pressed comunica esse estado: true significa pressionado e false não pressionado. O valor precisa acompanhar o estado real sempre que a pessoa ativa o controle; não é apenas um rótulo fixo.",
    example: '<button aria-pressed="true">Favoritar</button>\n<button aria-pressed="false">Favoritar</button>',
    commonMistake: "Deixar aria-pressed sempre true, mesmo depois de desfavoritar, ou aplicar esse atributo a uma ação que não alterna estado.",
    checklist: ["O controle realmente alterna entre dois estados?", "O valor de aria-pressed acompanha o estado atual?", "O texto do botão continua identificando a ação?"],
  },
  "nome-aria-labelled": {
    explanation: "aria-labelledby cria o nome acessível usando o texto de outro elemento da página. Seu valor é uma lista de ids existentes, separados por espaço; a ordem dos ids determina a ordem do nome combinado. Quando há um label nativo apropriado para um campo, ele costuma ser a opção mais simples.",
    example: '<h2 id="titulo-busca">Buscar no acervo</h2>\n<input type="search" aria-labelledby="titulo-busca">',
    commonMistake: "Apontar para um id inexistente, duplicado ou para um elemento sem texto útil.",
    checklist: ["O id referenciado existe e é único?", "O texto referenciado descreve o campo?", "Um label HTML nativo seria mais simples aqui?"],
  },
  "primeira-regra-aria": {
    explanation: "A primeira regra prática do ARIA é preferir HTML nativo sempre que ele expressar a função necessária. Um button já é focável, responde a teclado e expõe sua semântica; uma div com role=\"button\" não ganha automaticamente esses comportamentos. ARIA descreve semântica, não implementa interação.",
    example: '<button type="button">Reservar livro</button>\n<!-- Evite imitar um botão com div role="button" -->',
    commonMistake: "Acreditar que adicionar role a qualquer elemento o transforma em um controle funcional equivalente ao elemento nativo.",
    checklist: ["Existe um elemento HTML nativo para esta função?", "O controle funciona por teclado sem código extra?", "ARIA está resolvendo uma lacuna real, não duplicando HTML?"],
  },
  "role-estado": {
    explanation: "Uma mensagem de status informa uma atualização sem mover o foco, como uma reserva concluída. role=\"status\" cria uma região de anúncio educado, com comportamento de aria-live=\"polite\" implícito; seu conteúdo deve ser atualizado quando o resultado acontecer. Evite anúncios duplicados: live region não deve ser aplicada indiscriminadamente.",
    example: '<p role="status">Livro reservado com sucesso.</p>',
    commonMistake: "Usar role=alert para toda mensagem, atualizar uma região que ainda não existe sem testar suporte, ou anunciar a mesma mensagem por várias regiões.",
    checklist: ["A mensagem é informativa e não exige interrupção imediata?", "Ela é atualizada quando o resultado muda?", "A pessoa recebe um único anúncio claro?"],
  },
  expanded: {
    explanation: "aria-expanded comunica se um controle expansor mostra (true) ou oculta (false) conteúdo relacionado. O valor precisa mudar junto com a interface. aria-controls pode apontar para o id do painel, mas não abre nem fecha o painel por si só: o comportamento deve existir no código da aplicação.",
    example: '<button aria-expanded="false" aria-controls="detalhes">Detalhes</button>\n<section id="detalhes" hidden>Informações adicionais</section>',
    commonMistake: "Definir aria-expanded sem realmente mostrar/ocultar o conteúdo ou nunca atualizar seu valor.",
    checklist: ["O estado anunciado corresponde ao que está visível?", "O botão controla o painel indicado?", "A interação funciona por teclado e toque?"],
  },
  "tab-shift-tab": {
    explanation: "Tab move o foco para o próximo controle na ordem de navegação e Shift+Tab volta ao anterior. Controles HTML nativos já entram nessa sequência. tabindex=\"-1\" remove um elemento da navegação sequencial; use-o apenas quando o foco for colocado nele por código, não para controles que precisam ser alcançados normalmente.",
    example: '<button>Reservar</button>\n<button>Cancelar</button>',
    commonMistake: "Remover controles importantes da sequência de Tab ou tentar corrigir a ordem visual com muitos valores de tabindex.",
    checklist: ["Todos os controles necessários podem ser alcançados com Tab?", "Shift+Tab volta em uma ordem previsível?", "Não há tabindex negativo em uma ação que precisa ser alcançada?"],
  },
  "enter-space": {
    explanation: "Links normalmente são ativados com Enter; botões nativos, com Enter e Espaço. Esses comportamentos são parte da semântica e reduzem código personalizado. Um elemento genérico com tabindex recebe foco, mas não passa a responder automaticamente às teclas de ativação.",
    example: '<button type="button">Confirmar reserva</button>\n<a href="/catalogo">Voltar ao catálogo</a>',
    commonMistake: "Usar uma div focável para uma ação e esquecer de implementar teclado, papel, estado e comportamento esperado.",
    checklist: ["Ação executável usa button e navegação usa link?", "Enter ativa o link e o botão?", "Espaço também ativa botões nativos?"],
  },
  ordem: {
    explanation: "A ordem de foco precisa acompanhar a sequência lógica do conteúdo. tabindex positivo coloca controles antes dos elementos nativos e cria uma segunda ordem difícil de manter. Na maioria dos casos, a ordem correta vem naturalmente da ordem do HTML; reorganize o DOM em vez de atribuir números positivos.",
    example: '<button>Ver catálogo</button>\n<button>Reservar livro</button>',
    commonMistake: "Definir tabindex=\"1\", \"2\" e assim por diante para imitar o layout visual: uma inserção futura pode quebrar a sequência.",
    checklist: ["A sequência de Tab faz sentido para concluir a tarefa?", "A ordem visual e a ordem do HTML são coerentes?", "Não há valores positivos de tabindex?"],
  },
  indicador: {
    explanation: "O foco visual mostra qual controle receberá a próxima ação do teclado. :focus-visible permite destacar controles quando o navegador identifica navegação por teclado. Não remova outline sem substituí-lo por um indicador suficientemente perceptível e com contraste adequado.",
    example: "button:focus-visible {\n  outline: 3px solid #2058a7;\n  outline-offset: 2px;\n}",
    commonMistake: "Usar outline:none por estética, deixar o indicador atrás de outro elemento ou depender apenas de uma mudança sutil de cor.",
    checklist: ["Tab deixa claro qual controle está focado?", "O contorno contrasta com o fundo?", "O indicador não é cortado ou encoberto?"],
  },
  esc: {
    explanation: "A tecla Escape é uma convenção para dispensar camadas temporárias, como diálogos e menus abertos. Ao fechar, o foco geralmente deve retornar ao controle que abriu a camada; se a ação concluir um fluxo, deve ir para um destino lógico. Uma alternativa visível de fechar também é importante.",
    example: '<button type="button" aria-label="Fechar detalhes">Fechar</button>\n<!-- A aplicação também trata Escape e devolve o foco ao acionador. -->',
    commonMistake: "Esc fechar a camada, mas deixar o foco perdido no documento ou preso em um elemento que desapareceu.",
    checklist: ["Escape dispensa a camada quando apropriado?", "Há um botão de fechar nomeado?", "O foco retorna ao acionador ou a um destino previsível?"],
  },
  "foco-programatico": {
    explanation: "Após uma ação que altera a tela, o foco pode precisar ser movido para o novo contexto para que a pessoa perceba a mudança. tabindex=\"-1\" permite focar programaticamente um título sem inseri-lo na sequência normal de Tab. O atributo sozinho não move o foco: JavaScript precisa chamar focus() no momento adequado.",
    example: '<h1 id="confirmacao" tabindex="-1">Reserva confirmada</h1>\n<!-- Após concluir a ação: document.querySelector("#confirmacao").focus() -->',
    commonMistake: "Adicionar tabindex=\"-1\" e esperar que o foco mude automaticamente, ou mover foco em toda atualização pequena.",
    checklist: ["A mudança de contexto é importante para ser anunciada?", "O foco vai para um destino visível e útil?", "A próxima navegação por Tab continua lógica?"],
  },
  "rotulo-visivel": {
    explanation: "Um rótulo visível deve identificar o campo antes do preenchimento e continuar disponível depois que o campo recebe valor. Placeholder é apenas uma dica temporária e não substitui label: pode desaparecer, ter contraste baixo e não ser anunciado de forma consistente. Associe label e input com for/id ou aninhe o controle no label.",
    example: '<label for="email">E-mail</label>\n<input id="email" name="email" type="email">',
    commonMistake: "Usar somente placeholder como rótulo ou escrever um texto visual que não está programaticamente ligado ao input.",
    checklist: ["A finalidade está escrita fora do placeholder?", "O label está ligado ao campo correto?", "O campo mantém um nome claro depois de preenchido?"],
  },
  "campo-obrigatorio": {
    explanation: "A pessoa precisa saber que um campo é obrigatório antes de enviar o formulário. O atributo required comunica a exigência ao navegador e às tecnologias assistivas, mas também informe isso no rótulo ou nas instruções visíveis. Não use apenas cor ou asterisco sem explicar seu significado.",
    example: '<label for="nome">Nome completo (obrigatório)</label>\n<input id="nome" name="nome" required>',
    commonMistake: "Marcar required só no código, sem aviso visível, ou indicar obrigatoriedade apenas por uma cor.",
    checklist: ["A obrigatoriedade é visível antes do envio?", "O campo também tem required quando de fato necessário?", "O símbolo usado, se houver, está explicado?"],
  },
  "grupo-campos": {
    explanation: "fieldset agrupa controles relacionados e legend fornece o nome do grupo. Em perguntas com opções de rádio ou checkboxes, esse nome dá contexto adicional a cada opção. Um título visual em strong não tem automaticamente a mesma associação semântica.",
    example: '<fieldset>\n  <legend>Como prefere receber novidades?</legend>\n  <input id="email-opcao" type="checkbox">\n  <label for="email-opcao">Por e-mail</label>\n</fieldset>',
    commonMistake: "Usar fieldset para layout sem relação entre os controles ou esquecer a legend que explica o grupo.",
    checklist: ["Os campos respondem a uma mesma pergunta ou tema?", "A legend descreve o grupo?", "Cada opção ainda possui seu próprio rótulo?"],
  },
  "erro-descrito": {
    explanation: "Quando o valor é inválido, aria-invalid=\"true\" comunica o estado e aria-describedby pode ligar a explicação ao campo. O id citado deve existir. A mensagem precisa dizer qual é o problema; dê foco ao primeiro campo com erro após o envio quando fizer sentido e não dependa apenas de uma borda vermelha.",
    example: '<label for="email">E-mail</label>\n<input id="email" aria-invalid="true" aria-describedby="erro-email">\n<p id="erro-email">Digite um e-mail no formato nome@exemplo.com.</p>',
    commonMistake: "Apontar para um id inexistente, anunciar o campo inválido sem explicar a correção ou manter aria-invalid=true depois que o erro foi resolvido.",
    checklist: ["A mensagem explica o erro e como corrigi-lo?", "aria-describedby aponta para o texto certo?", "O estado inválido é removido quando o valor é corrigido?"],
  },
  autocomplete: {
    explanation: "autocomplete descreve a finalidade de dados pessoais comuns, como name, email ou postal-code. Navegadores podem usar essa informação para preencher dados e tecnologias assistivas podem apresentar controles de entrada apropriados. Escolha um token padronizado que corresponda ao propósito real, não ao nome interno do campo.",
    example: '<label for="nome">Nome</label>\n<input id="nome" name="nome" autocomplete="name">',
    commonMistake: "Usar autocomplete para descrever qualquer texto digitado, desativá-lo sem motivo ou escolher um token que não corresponde ao dado pedido.",
    checklist: ["O campo coleta um dado pessoal com propósito conhecido?", "O token padronizado corresponde exatamente a esse propósito?", "O atributo name continua identificando o dado enviado?"],
  },
  "validacao-inline": {
    explanation: "Uma mensagem de validação útil identifica o campo, explica o problema e sugere uma correção. Validação nativa, como type=\"email\" ou required, ajuda, mas não elimina a necessidade de mensagens compreensíveis. role=\"alert\" pode anunciar erros dinâmicos imediatamente; use com moderação para evitar interromper a leitura repetidamente.",
    example: '<label for="senha">Senha</label>\n<input id="senha" aria-describedby="erro-senha" aria-invalid="true">\n<p id="erro-senha" role="alert">Use ao menos 8 caracteres.</p>',
    commonMistake: "Exibir apenas 'inválido' sem explicar como corrigir, limpar o campo sem aviso ou usar alert para mensagens que não são urgentes.",
    checklist: ["A mensagem identifica o problema e a correção?", "Ela está associada ao campo?", "O anúncio é oportuno e não repetitivo?"],
  },
  tabs: {
    explanation: "Abas alternam entre painéis dentro da mesma área. Um padrão completo relaciona tablist, tabs e tabpanels, atualiza aria-selected, controla a visibilidade e define teclado: setas movem entre abas e Enter/Espaço pode ativar conforme o modelo escolhido. Apenas adicionar role=\"tab\" não implementa esse comportamento.",
    example: '<div role="tablist" aria-label="Informações do livro">\n  <button role="tab" aria-selected="true" aria-controls="painel-1" id="aba-1">Resumo</button>\n</div>\n<section role="tabpanel" id="painel-1" aria-labelledby="aba-1">...</section>',
    commonMistake: "Adicionar roles sem sincronizar seleção, painel visível, foco e navegação por setas.",
    checklist: ["Cada tab aponta para um painel existente?", "Apenas a aba ativa anuncia aria-selected=true?", "Setas movem o foco conforme o padrão escolhido?"],
  },
  accordion: {
    explanation: "Um accordion revela ou oculta uma seção de conteúdo. O acionador deve ser um botão nativo, informar aria-expanded e controlar um painel cujo estado visual coincide com o anunciado. O título da seção costuma conter o botão, preservando uma hierarquia de títulos navegável.",
    example: '<h2><button aria-expanded="false" aria-controls="detalhes">Detalhes do curso</button></h2>\n<div id="detalhes" hidden>Oito lições práticas.</div>',
    commonMistake: "Atualizar aria-expanded sem atualizar o painel, ou usar um elemento que parece botão mas não responde a Enter e Espaço.",
    checklist: ["O acionador é um button dentro de um título apropriado?", "O estado expandido combina com a visibilidade do painel?", "aria-controls aponta para o id correto?"],
  },
  modal: {
    explanation: "Uma janela modal interrompe temporariamente o fluxo para uma tarefa. Ela precisa de um nome acessível, foco inicial dentro dela, contenção do Tab enquanto estiver aberta e retorno do foco ao acionador ao fechar. aria-modal descreve a modalidade, mas não implementa sozinho o confinamento de foco nem impede interação com o fundo.",
    example: '<div role="dialog" aria-modal="true" aria-labelledby="titulo-modal">\n  <h2 id="titulo-modal">Confirmar reserva</h2>\n  <button>Cancelar</button>\n</div>',
    commonMistake: "Considerar a modal acessível após incluir somente role=dialog e aria-modal, sem gerenciar abertura, teclado e retorno de foco.",
    checklist: ["A modal tem título associado?", "O foco entra e permanece nela enquanto estiver aberta?", "Escape/fechar devolve o foco ao acionador?"],
  },
  menu: {
    explanation: "Menu ARIA é um padrão de aplicação com interações próprias, como setas para navegar e comportamentos específicos de foco. Links comuns de navegação de um site geralmente devem usar nav, ul e a, sem role=menu. Escolha role=menu para um componente que realmente implementa o padrão de menu, não só porque parece um menu visual.",
    example: '<nav aria-label="Principal">\n  <ul><li><a href="/acervo">Acervo</a></li></ul>\n</nav>\n<!-- Navegação comum: não precisa role="menu". -->',
    commonMistake: "Colocar role=menu em uma lista comum de links e, com isso, prometer teclas e papéis que o componente não implementa.",
    checklist: ["É navegação de site ou um menu de aplicação?", "Os papéis escolhidos correspondem ao padrão real?", "O teclado implementa as teclas que o papel implica?"],
  },
  tooltip: {
    explanation: "Tooltip apresenta uma descrição breve relacionada a um controle, normalmente ao receber foco ou passar o ponteiro. aria-describedby associa o texto, mas o componente também precisa tornar a dica visível, manter sua disponibilidade enquanto o ponteiro/foco estiver sobre ela e permitir dispensá-la quando apropriado. Conteúdo interativo não deve ficar dentro de um tooltip.",
    example: '<button aria-describedby="ajuda-arquivo">Enviar arquivo</button>\n<span id="ajuda-arquivo">São aceitos arquivos de até 10 MB.</span>',
    commonMistake: "Exibir a dica apenas ao passar o mouse, ocultá-la para quem usa teclado ou colocar links e botões dentro do tooltip.",
    checklist: ["A dica aparece com foco e ponteiro?", "O controle continua tendo nome próprio?", "Conteúdo que exige interação foi apresentado fora do tooltip?"],
  },
  "componente-teclado": {
    explanation: "Componentes temporários devem ter uma forma previsível de sair sem mouse. Escape costuma fechar modal, menu ou painel, e o foco deve retornar para quem abriu o componente ou ir para um destino lógico. O botão de fechar precisa de nome; se o desenho for apenas um X, explique sua finalidade em texto acessível.",
    example: '<button type="button" aria-label="Fechar janela">×</button>\n<!-- O componente também precisa tratar Escape e restaurar o foco. -->',
    commonMistake: "Fechar apenas visualmente, deixar o foco em um elemento removido ou usar aria-label vazio/genérico.",
    checklist: ["O componente tem botão de fechar com nome claro?", "Escape funciona quando esperado?", "Ao fechar, o foco retorna a um ponto utilizável?"],
  },
};

export function getLessonConcept(lesson: Lesson) {
  return lessonConcepts[lesson.id];
}
