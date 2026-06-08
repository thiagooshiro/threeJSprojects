# ✊✋✌️ Pedra, Papel e Tesoura

Um projeto scaffold para aprender lógica condicional, manipulação do DOM e gerenciamento de placares. Os alunos vão implementar a lógica de jogo, eventos e atualizações visuais.

## 🎯 Objetivo

Criar um jogo simples de Pedra, Papel e Tesoura onde o jogador enfrenta o computador.

Funcionalidades mínimas:
- Jogador escolhe entre Pedra, Papel ou Tesoura
- Computador escolhe aleatoriamente
- Mostrar o vencedor da rodada (Jogador, Computador ou Empate)
- Atualizar placar para jogador e computador
- Reiniciar placar

---

## 📋 Requisitos Obrigatórios

### Requisito 1: Selecionar elementos

Identifique no `index.html`:
- Botões de escolha (`.choice`)
- `#player-score` e `#computer-score`
- `#result-text`
- `#reset-btn`

**Exemplo parcial:**
```javascript
const resultText = document.querySelector('#result-text');
const choices = document.querySelectorAll(???); // selecione todos os botões de escolha
```

---

### Requisito 2: Estado do jogo

Crie variáveis para armazenar `playerScore` e `computerScore` e inicialize em 0.

---

### Requisito 3: Escolha do computador

Implemente `getComputerChoice()` que retorna aleatoriamente `'rock'`, `'paper'` ou `'scissors'`.

**Perguntas guiadoras:**
- Como gerar um número aleatório inteiro em uma faixa? (`Math.random()`)

---

### Requisito 4: Determinar o vencedor

Implemente `determineWinner(playerChoice, computerChoice)` que retorna `'player'`, `'computer'` ou `'draw'`.

**Dica:** liste as combinações vencedoras (rock > scissors, scissors > paper, paper > rock) e implemente com `if/else`.

---

### Requisito 5: Jogar uma rodada

Implemente `playRound(playerChoice)` que:
- pega a escolha do computador
- determina o vencedor
- atualiza os placares
- atualiza o `#result-text` com uma mensagem clara

**Perguntas guiadoras:**
- Como você atualiza o texto no DOM?
- Como você atualiza os números do placar?

---

### Requisito 6: Reiniciar jogo

Implemente `resetGame()` que zera os placares e atualiza o display.

---

### Requisito 7: Eventos

Adicione listeners aos botões de escolha para chamar `playRound()` com `this.dataset.choice`, e ao `#reset-btn` para chamar `resetGame()`.

**Exemplo parcial:**
```javascript
choices.forEach(button => {
  button.addEventListener('click', function() {
    const playerChoice = this.dataset.choice;
    playRound(playerChoice);
  });
});
```

---

## ✅ Critérios de Completude

- [ ] Requisito 1: Elementos selecionados
- [ ] Requisito 2: Estado iniciado em 0
- [ ] Requisito 3: `getComputerChoice()` implementado
- [ ] Requisito 4: `determineWinner()` implementado
- [ ] Requisito 5: `playRound()` atualiza placares e `#result-text`
- [ ] Requisito 6: `resetGame()` zera placares
- [ ] Requisito 7: Eventos funcionando sem erros

---

## 🚀 Extras

- Implementar sequência melhor de UX (animação, destaque da escolha vencedora)
- Persistir placar em `localStorage`
- Melhorar mensagens (ex: "Pedra quebra Tesoura — você ganhou!")

---

## 📖 Dicas

- Teste uma função de cada vez no console
- Traga os conceitos de lógica que você já conhece: arrays, if/else, Math.random

**Bom trabalho!**
