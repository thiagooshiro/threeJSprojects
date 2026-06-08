// Passo 1: selecione os elementos que você precisa
// - botões de escolha (Pedra/Papel/Tesoura)
// - display do resultado
// - placares (player e computer)
// - botão de reiniciar

// Passo 2: crie variáveis de estado
// - playerScore, computerScore

// Passo 3: função getComputerChoice()
// - deve retornar aleatoriamente 'rock', 'paper' ou 'scissors'

// Passo 4: função determineWinner(playerChoice, computerChoice)
// - recebe as duas escolhas e retorna 'player', 'computer' ou 'draw'
// - treine a lógica com condições (if/else)

// Passo 5: função playRound(playerChoice)
// - chama getComputerChoice()
// - chama determineWinner()
// - atualiza os placares
// - mostra a mensagem no display

// Passo 6: função updateDisplay() para atualizar texto e placares

// Passo 7: função resetGame() que zera os placares e o texto

// Passo 8: adicione eventos aos botões de escolha
// - cada botão deve chamar playRound com o valor de data-choice

// Exemplo parcial de sintaxe (não é a solução completa):
// const choices = document.querySelectorAll('.choice');
// choices.forEach(btn => {
//   btn.addEventListener('click', function() {
//     const playerChoice = this.dataset.choice;
//     playRound(playerChoice);
//   });
// });

// Dica: para escolher aleatoriamente, use Math.random()
// Dica2: para comparar escolhas, pense nas combinações vencedoras: rock > scissors, scissors > paper, paper > rock
