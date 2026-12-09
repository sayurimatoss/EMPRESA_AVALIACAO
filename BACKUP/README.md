# Calling in the Underworld — versão simples

Esta versão usa somente HTML, CSS e quatro arquivos JavaScript: `data.js`, `state.js`, `transitions.js` e `script.js`. Não precisa de React, Babylon.js, Node.js, npm ou internet.

## Como executar no Chrome

1. Baixe ou copie a pasta inteira `calling-underworld-simple`.
2. Abra a pasta no computador.
3. Dê duplo clique em `index.html`.
4. O jogo abrirá no Google Chrome.

Também é possível abrir pelo VS Code instalando a extensão **Live Server**, clicando com o botão direito em `index.html` e escolhendo **Open with Live Server**.

## Como jogar

Clique em **Começar**, veja a transição esfumaçada, leia a fala do personagem e escolha uma resposta. O jogo possui quinze perguntas, transições antes de cada entrevistador, carta de resultado, créditos e botão para jogar novamente.

## Arquivos

- `index.html`: estrutura da página.
- `style.css`: visual e responsividade.
- `data.js`: personagens, perguntas e resultados.
- `state.js`: estado da etapa, pergunta e pontuação.
- `transitions.js`: telas de transição esfumaçadas.
- `script.js`: telas, respostas e fluxo do jogo.
