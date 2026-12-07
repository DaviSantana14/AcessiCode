# AcessiCode

Protótipo visual em Next.js para o DRS do AcessiCode. A página inicial apresenta as trilhas e abre uma lição demonstrativa de cada tema.

## Rodar localmente

```sh
npm ci
npm run dev
```

Abra [localhost:3000](http://localhost:3000). Para experimentar o fluxo, escolha **Continuar lição**, verifique o HTML inicial, abra o **Blind Mode** e use `Tab` para passar pelos botões simulados. Depois, aplique a instrução e verifique o código novamente.

O progresso e o contraste duram até recarregar a página. A área docente usa dados fictícios. O playground verifica o objetivo de cada exercício e o Blind Mode mostra anúncios textuais dos botões de exemplo.

## Referências de UI/UX

- Instruções curtas, um exercício por vez, foco visível e feedback junto à tarefa. [W3C WAI, conteúdo utilizável](https://www.w3.org/TR/coga-usable/) e [WCAG, foco visível](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html)
- Editor e prévia lado a lado em telas largas. O próprio HTML da aula inspira o mapa semântico da página inicial. [freeCodeCamp, introdução prática ao HTML](https://www.freecodecamp.org/news/freecodecamp-responsive-web-design-study-guide) e [W3C APG, regiões semânticas](https://www.w3.org/WAI/ARIA/apg/practices/landmark-regions/)
- Uma ação principal para retomar a lição. As demais trilhas ficam em uma lista com progresso em texto. [GOV.UK Design System, botões](https://design-system.service.gov.uk/components/button/)
- Paleta plana e elementos visuais ligados ao exercício. O levantamento consultado discute a associação entre certos padrões visuais e interfaces geradas por IA, incluindo a influência da popularidade do Tailwind. [HTTP Archive, Web Almanac 2025](https://almanac.httparchive.org/en/2025/generative-ai#ai-colors)
