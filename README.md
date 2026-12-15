# AcessiCode

Demonstração educacional para aprender acessibilidade web com explicações conceituais e exercícios práticos em HTML e CSS. Construída com Next.js, React e TypeScript.

**Versão publicada:** [acessi-code.vercel.app](https://acessi-code.vercel.app/)

## Trilhas

O catálogo tem cinco trilhas e 32 lições, organizadas em uma sequência progressiva:

| Trilha | Lições | Conteúdo |
|---|---:|---|
| HTML Semântico | 8 | Regiões, navegação, seções, títulos, rótulos, listas e imagens |
| Fundamentos de WAI-ARIA | 6 | HTML nativo, nomes acessíveis, estados e mensagens |
| Gerenciamento de Foco | 6 | Tab e Shift+Tab, ativação por teclado, ordem, foco visível e Escape |
| Formulários Acessíveis | 6 | Rótulos, campos obrigatórios, grupos, erros e autocomplete |
| Componentes Interativos | 6 | Abas, accordion, tooltip, menus e modais |

Cada lição começa com uma explicação, exemplo, erro comum, impacto para quem usa e uma lista de verificação. Em seguida, a pessoa pratica no Playground, recebe feedback do validador didático e pode explorar o simulador de leitor.

## Executar localmente

Requer Node.js e npm.

```sh
npm ci
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000). Para verificar a compilação de produção, execute `npm run build`.

## Usar a demonstração

1. Acesse **Entrar** e escolha **Criar perfil**.
2. Crie um perfil de estudante com apelido fictício e responda às perguntas de nivelamento. O resultado mostra um nível inicial e recomenda uma trilha.
3. Abra uma trilha e escolha uma lição. Leia o conceito antes de clicar em **Praticar no Playground**.
4. Edite o código e use **Run check** para receber feedback sobre o exercício. Use **Ouvir tudo** ou **Ouvir** para acompanhar a leitura na prévia e no editor HTML. Pressione `Esc` para interromper a leitura e focar a prévia.
5. Consulte **Minha conta** para ver os dados do perfil e o nivelamento. A **Área docente** demonstra progresso e erros registrados no navegador.

## Limites da demonstração

- Login, cadastro e painel são protótipos locais; não existe autenticação nem conta em servidor.
- Use apenas dados fictícios. A senha informada no formulário não é armazenada.
- Perfil, nivelamento, progresso, tempo de estudo, rascunhos e preferências são mantidos no `localStorage` do navegador. Eles não são sincronizados entre dispositivos.
- A turma exibida no painel docente é fictícia; os dados de atividade correspondem ao navegador atual.
- O validador verifica regras específicas dos exercícios. Ele é didático e não substitui uma auditoria WCAG, testes com tecnologias assistivas ou avaliação por pessoas com deficiência.
- O simulador de leitor apresenta os anúncios em texto. O áudio opcional depende de uma voz local em português disponível no navegador.
- A prévia de código é executada em um `iframe` isolado e restringe os elementos e atributos aceitos.

Os dados locais podem ser removidos na página **Privacidade**.

## Deploy

O projeto está hospedado na Vercel em [https://acessi-code.vercel.app/](https://acessi-code.vercel.app/). Com o repositório conectado, novos pushes para a branch de produção configurada na Vercel iniciam um novo deploy.

O deploy publica a demonstração, mas não transforma o login local em autenticação de servidor.

## Tecnologias

- Next.js 16
- React 19
- TypeScript 5
