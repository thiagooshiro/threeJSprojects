# 📋 Lista de Tarefas - Todo List

Um projeto scaffold para aprender **manipulação do DOM** e **eventos em JavaScript**. Você vai construir uma aplicação funcional de lista de tarefas seguindo requisitos claros e progressivos.

## 🎯 Objetivo

Implementar a lógica JavaScript para que o usuário consiga:
- ✍️ Adicionar novas tarefas digitando e clicando no botão
- ✅ Marcar tarefas como concluídas (com visual de risco)
- 🗑️ Deletar tarefas individuais

## 📚 O Que Você Vai Aprender

- Seleção de elementos do DOM
- Criação dinâmica de elementos HTML
- Manipulação de eventos
- Trabalho com classes CSS via JavaScript
- Validação básica de entrada do usuário

---

## 📋 Requisitos Obrigatórios

### **Requisito 1: Selecionar os Elementos do HTML**

**O que fazer:**
Você precisa capturar os elementos do HTML que você vai utilizar. Abra o `index.html` e identifique os elementos com `id`. 

**Perguntas guiadoras:**
- Qual é o `id` do campo de texto (input)?
- Qual é o `id` do botão "Adicionar"?
- Qual é o `id` da lista (ul)?

**O que esperar:**
No seu `main.js`, você deve ter 3 variáveis armazenando esses elementos do DOM.

**Exemplo de sintaxe:**
```javascript
const taskInput = document.querySelector('#task-input');
// Agora você: faça o mesmo para o botão e para a lista
```

**Dica:** Pesquise sobre `document.querySelector()` ou `document.getElementById()`

---

### **Requisito 2: Criar a Função de Adicionar Tarefa**

**O que fazer:**
Crie uma função chamada `addTask()` que será responsável por adicionar uma nova tarefa à lista.

**O que essa função deve fazer (em ordem):**
1. Ler o valor digitado no campo de texto
2. Verificar se o campo não está vazio (se estiver, não fazer nada)
3. Criar um novo elemento `<li>` com a classe `task`
4. Criar um elemento para o texto da tarefa com a classe `task__text`
5. Criar um botão de deletar com a classe `task__delete` e o texto "✕"
6. Adicionar o texto e o botão dentro do `<li>`
7. Adicionar o `<li>` na lista
8. Limpar o campo de texto após adicionar

**Exemplos de sintaxe útil:**
```javascript
// Ler valor do input
const taskValue = taskInput.value;

// Criar um novo elemento
const li = document.createElement('li');

// Adicionar classe a um elemento
li.classList.add('task');

// Adicionar um elemento dentro de outro
li.appendChild(span);
```

**Perguntas guiadoras:**
- Como você verifica se uma string está vazia?
- Como você cria um novo span para o texto?
- Como você monta todos os elementos juntos?

**Dica:** Pesquise `createElement()`, `appendChild()`, `classList.add()`, `value`, `trim()`

---

### **Requisito 3: Adicionar Evento ao Botão "Adicionar"**

**O que fazer:**
Faça o botão executar a função `addTask()` quando clicado.

**Exemplo de sintaxe:**
```javascript
addButton.addEventListener('click', ???);
// O que você deve colocar no lugar de ???
```

**Perguntas guiadoras:**
- Qual método é usado para "escutar" um evento de clique?
- Como você passa uma função como argumento para um evento?

**O que testar:**
- Digite uma tarefa no input
- Clique em "Adicionar"
- A tarefa deve aparecer na lista

**Dica:** Pesquise sobre `addEventListener()`

---

### **Requisito 4: Marcar Tarefa Como Concluída**

**O que fazer:**
Quando o usuário clica na tarefa (não no botão de deletar), ela deve ser marcada como concluída com um visual de risco.

**Informação importante:**
No CSS já existe a classe `task_done` que faz o texto ficar riscado e acinzentado. Você só precisa **aplicar/remover essa classe** quando apropriado.

**Exemplo de sintaxe:**
```javascript
li.addEventListener('click', function(event) {
  if (event.target !== deleteButton) {
    li.classList.toggle(???);
    // Qual classe você deve alternar?
  }
});
```

**Perguntas guiadoras:**
- Qual método alterna (adiciona e remove) uma classe?
- Como você sabe em qual elemento o usuário clicou?
- Como você impede que clicar no botão de deletar também marque a tarefa como concluída?

**O que testar:**
- Clique em uma tarefa da lista
- O texto deve ficar riscado
- Clique novamente e o risco desaparece

**Dicas:**
- Pesquise: `classList.toggle()`, `event.target`
- Este evento deve ser adicionado à tarefa quando ela é criada (dentro da função `addTask()`)

---

### **Requisito 5: Deletar Tarefa**

**O que fazer:**
Quando o usuário clica no botão "✕", a tarefa deve ser removida da lista.

**Exemplo de sintaxe:**
```javascript
deleteButton.addEventListener('click', function() {
  ???.remove();
  // O que você deve remover?
});
```

**Perguntas guiadoras:**
- Qual método remove um elemento do DOM?
- Em qual elemento você deve chamar o `remove()`?

**O que testar:**
- Clique no botão "✕" de qualquer tarefa
- A tarefa deve desaparecer da lista

**Dica:** Pesquise sobre `remove()`


---

## ✅ Critérios de Completude

Seu projeto está **100% completo** quando:

- [ ] Requisito 1: Os 3 elementos do HTML estão selecionados corretamente
- [ ] Requisito 2: A função `addTask()` cria e adiciona tarefas à lista
- [ ] Requisito 3: O botão "Adicionar" executa a função ao ser clicado
- [ ] Requisito 4: Clicar na tarefa alterna a classe `task_done` (risca o texto)
- [ ] Requisito 5: O botão "✕" remove a tarefa da lista
- [ ] O input é validado (não permite tarefas vazias)
- [ ] O input é limpo após adicionar uma tarefa
- [ ] O projeto funciona sem erros no console do navegador

---

## 🚀 Extras (Desafios Opcionais)

Quer ir além? Implemente esses desafios para incrementar seu projeto:

### **Extra 1: Adicionar Tarefa Pressionando Enter**

Faça a tarefa ser adicionada quando o usuário pressiona a tecla **Enter** no input, não apenas clicando no botão.

**Exemplo de sintaxe:**
```javascript
taskInput.addEventListener('keypress', function(event) {
  if (event.key === ???) {
    // O que fazer aqui?
  }
});
```

**Perguntas guiadoras:**
- Qual evento é disparado quando uma tecla é pressionada?
- Como você sabe qual tecla foi pressionada?
- Como você verifica se foi a tecla Enter?

**Dica:** Pesquise sobre `keypress` ou `keydown` e `event.key`

---

### **Extra 2: Armazenar Tarefas no LocalStorage**

Faça as tarefas persistirem mesmo após recarregar a página. Use `localStorage` para salvar e recuperar a lista de tarefas.

**Exemplo de sintaxe:**
```javascript
// Salvar
localStorage.setItem('tarefas', JSON.stringify(???));

// Recuperar
const tarefas = JSON.parse(localStorage.getItem(???));
```

**Perguntas guiadoras:**
- Como você salva dados no navegador?
- Como você recupera dados salvos?
- Quando você deve salvar as tarefas?
- Quando você deve recuperar as tarefas?
- O que você precisa salvar: só o texto ou toda a estrutura HTML?

**Dica:** Pesquise sobre `localStorage.setItem()` e `localStorage.getItem()`

**Desafio adicional:** Quando você deleta uma tarefa, ela também deve ser removida do `localStorage`

---

## 📁 Estrutura do Projeto

```
todolist/
├── index.html          # HTML da aplicação (não modificar)
├── styles/
│   └── style.css       # Estilos CSS (não modificar)
├── scripts/
│   └── main.js         # Seu código JavaScript
└── README.md           # Este guia
```

---

## 💡 Dicas de Aprendizado

**Como abordar este projeto:**

1. **Leia os requisitos com atenção** - Entenda o que cada um pede antes de codificar
2. **Implemente um requisito por vez** - Não tente fazer tudo de uma vez
3. **Teste incrementalmente** - Depois de implementar cada requisito, teste no navegador
4. **Use o Console** (`F12` → Aba Console) para:
   - Testar seus comandos
   - Ver mensagens de erro
   - Debugar seu código
5. **Pesquise na documentação** - MDN é seu melhor amigo!
6. **Não tenha medo de erros** - Erros são parte do aprendizado. Leia a mensagem de erro e tente entender o que deu errado.
7. **Releia o CSS** - As classes já existem no arquivo `style.css`, você só precisa entender como aplicá-las

---

## 📖 Recursos Úteis

Quando ficar preso em algo, pesquise esses tópicos:

- Selecionando elementos: `document.querySelector()`, `document.getElementById()`
- Criando elementos: `document.createElement()`, `appendChild()`
- Manipulando conteúdo: `textContent`, `innerHTML`
- Classes CSS: `classList.add()`, `classList.remove()`, `classList.toggle()`
- Eventos: `addEventListener()`, `event.target`, `event.key`
- LocalStorage: `localStorage.setItem()`, `localStorage.getItem()`

**Links para pesquisar:**
- [MDN Web Docs](https://developer.mozilla.org/pt-BR/)
- Procure por "JavaScript" + o tópico que você quer aprender

---

**Bom trabalho! 🎉 Lembre-se: o objetivo é aprender, não apenas fazer funcionar.**
