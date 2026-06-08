// Passo 1: selecione os elementos do HTML que você vai precisar usar
// Dica: você vai precisar do campo de texto, do botão e da lista

// Passo 2: crie uma função que adiciona uma nova tarefa à lista
// Ela deve:
// - ler o valor digitado no campo de texto
// - verificar se o campo não está vazio (se estiver, não faz nada)
// - criar um novo elemento <li> com a classe "task"
// - criar um elemento para o texto da tarefa com a classe "task__text"
// - criar um botão de excluir com a classe "task__delete" e o texto "✕"
// - adicionar o texto e o botão dentro do <li>
// - adicionar o <li> na lista
// - limpar o campo de texto após adicionar

// Passo 3: adicione um evento de clique ao botão "Adicionar"
// que chama a função do Passo 2

// Passo 4: dentro da função do Passo 2, adicione um evento de clique
// no próprio item da lista (<li>) que alterne a classe "task_done"
// Dica: pesquise sobre o método classList.toggle()

// Passo 5: dentro da função do Passo 2, adicione um evento de clique
// no botão de excluir que remove o item da lista
// Dica: pesquise sobre o método remove()