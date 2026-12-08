# AcessiCode

Demonstração navegável em Next.js para o DRS do AcessiCode. Inclui os percursos de estudante e educador, seis lições, um Playground com prévia isolada e uma biblioteca de referências.

## Rodar localmente

```sh
npm ci
npm run dev
```

Abra [localhost:3000](http://localhost:3000). Para verificar a compilação de produção, execute `npm run build`.

## Roteiro para apresentação

1. Em **Entrar**, escolha **Criar perfil**, selecione **Estudante** e informe um apelido fictício.
2. Abra **Estruture uma página** e verifique o HTML inicial. Use o atalho do feedback para chegar à linha indicada.
3. Abra o **Blind Mode** e selecione **Títulos e regiões**. Percorra os anúncios pelo teclado. Ao trocar `<div>` por `<main>`, o anúncio **Conteúdo principal** passa a aparecer. Use `Esc` para voltar à prévia.
4. Faça a correção, verifique o código e avance para a próxima lição. O catálogo inclui duas lições de HTML, duas de WAI-ARIA e duas de gerenciamento de foco. A última permite editar CSS.
5. Abra **Área docente** e entre como educador. A tabela combina uma turma fictícia com o progresso deste navegador. As verificações da demonstração alimentam a lista de erros.

A opção **Leitor de tela** ativa orientações adicionais na plataforma e o Blind Mode simula os anúncios da página do exercício. O áudio usa uma voz local em português quando disponível. O perfil de demonstração, o progresso, o tempo, os rascunhos e as preferências ficam no navegador. A página **Privacidade** explica o uso desses dados e permite removê-los.

## Cobertura do DRS

| Requisitos | Demonstração e validação |
|---|---|
| RF01–RF03 | Entrada e criação de perfis simulados, preferências persistentes e catálogo com retomada, progresso e tempo de estudo. |
| RF04–RF05 | Prévia de HTML/CSS, verificações didáticas, atalho para a linha e simulação textual com áudio local opcional. |
| RF06–RF07 | Biblioteca filtrável por tema e painel docente com progresso e erros deste navegador. |
| RNF01–RNF04 | Hierarquia semântica, controles rotulados, contraste reforçado, navegação por teclado e layout responsivo. A avaliação com participantes e os testes reais com NVDA, VoiceOver e TalkBack são validações externas. |
| RNF05 | A prévia recebe HTML com elementos e atributos permitidos, roda em iframe sandbox e restringe recursos externos. |
| RNF06 e RN03 | Perfis fictícios, registro local e opção de apagar os dados. O painel docente apresenta progresso e tipos de erro. A revisão de conformidade com LGPD e LBI depende da avaliação jurídica do produto. |
| RN01, RN02 e RN04 | Exercícios e feedback referenciam critérios da WCAG, explicam a barreira observável e usam linguagem direta e inclusiva. A biblioteca inclui fontes de design universal e acessibilidade cognitiva. |

O roteiro foi verificado no Chrome nas seis lições, incluindo foco pelo teclado, preferências após recarregar, atualização da visão docente, limpeza de dados e isolamento da prévia. As 11 URLs do roteiro foram conferidas com zoom nativo de 200%. A inspeção automatizada com axe-core abrangeu nove estados da interface da plataforma.

## Referências de UI/UX

- Instruções curtas, um exercício por vez, foco visível e feedback junto à tarefa. [W3C WAI, conteúdo utilizável](https://www.w3.org/TR/coga-usable/) e [WCAG, foco visível](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html)
- Editor e prévia lado a lado em telas largas. O próprio HTML da aula inspira o mapa semântico da página inicial. [freeCodeCamp, introdução prática ao HTML](https://www.freecodecamp.org/news/freecodecamp-responsive-web-design-study-guide) e [W3C APG, regiões semânticas](https://www.w3.org/WAI/ARIA/apg/practices/landmark-regions/)
- Uma ação principal para retomar a lição. As demais trilhas ficam em uma lista com progresso em texto. [GOV.UK Design System, botões](https://design-system.service.gov.uk/components/button/)
- Paleta plana e elementos visuais ligados ao exercício. O levantamento consultado discute a associação entre certos padrões visuais e interfaces geradas por IA, incluindo a influência da popularidade do Tailwind. [HTTP Archive, Web Almanac 2025](https://almanac.httparchive.org/en/2025/generative-ai#ai-colors)
