# 🧮 Calculadora

Um projeto scaffold para aprender **lógica de programação**, **manipulação do DOM** e **gerenciamento de estado**. Você vai construir uma calculadora funcional seguindo requisitos claros e progressivos.

## 🎯 Objetivo

Implementar a lógica JavaScript para que a calculadora:
- 🔢 Exiba números quando os botões são clicados
- ➕➖✖️➗ Realize as 4 operações básicas (adição, subtração, multiplicação, divisão)
- 📊 Mostre o resultado quando o usuário clica em "="
- 🗑️ Limpe o display quando o usuário clica em "C"

## 📚 O Que Você Vai Aprender

- Lógica de máquina de estados
- Manipulação e armazenamento de dados
- Trabalho com operações matemáticas
- Atualização dinâmica de elementos DOM
- Eventos e listeners em JavaScript

---

## 📋 Requisitos Obrigatórios

### **Requisito 1: Selecionar os Elementos**

**O que fazer:**
Identifique todos os elementos que você vai precisar no HTML: o display e todos os botões.

**Perguntas guiadoras:**
- Qual é o `id` do display?
- Quantos botões tem na calculadora?
- Como você seleciona múltiplos elementos com a mesma classe ou padrão?

**Exemplo de sintaxe:**
```javascript
const display = document.querySelector('#display');
const numButtons = document.querySelectorAll(???);
// Como você selecionaria todos os botões de número?
```

**Dica:** Pesquise `document.querySelectorAll()` para selecionar múltiplos elementos de uma vez.

---

### **Requisito 2: Criar Variáveis de Estado**

**O que fazer:**
Crie variáveis para armazenar o estado da calculadora enquanto o usuário interage com ela.

**Você precisa armazenar:**
1. O primeiro número digitado
2. A operação escolhida (+, -, ×, ÷)
3. O segundo número (ainda sendo digitado)
4. Uma flag indicando se o usuário está digitando um novo número

**Exemplo de sintaxe:**
```javascript
let firstNumber = null;
let operation = null;
let shouldResetDisplay = ???;
// O que mais você precisa armazenar?
```

**Perguntas guiadoras:**
- Quando você precisa saber se o usuário clicou em uma operação?
- Como você diferencia o primeiro número do segundo?

**Dica:** Pense em cada interação do usuário e no que precisa ser lembrado.

---

### **Requisito 3: Função para Atualizar o Display**

**O que fazer:**
Crie uma função que atualiza o que aparece no display da calculadora.

**O que essa função deve fazer:**
1. Receber um valor (número ou texto)
2. Se for um novo número e o display está em "0", substituir
3. Se for um novo número e o display já tem algo, concatenar
4. Atualizar o display no HTML

**Exemplo de sintaxe:**
```javascript
function updateDisplay(value) {
  if (display.value === '0' || shouldResetDisplay) {
    display.value = value;
    shouldResetDisplay = false;
  } else {
    display.value += ???;
    // O que você deve concatenar?
  }
}
```

**Perguntas guiadoras:**
- Como você obtém o valor atual do display?
- Como você coloca um novo valor nele?
- Quando você deve substituir vs concatenar?

**Dica:** Pesquise sobre `value` para inputs e concatenação de strings.

---

### **Requisito 4: Função para Adicionar Números**

**O que fazer:**
Crie uma função que adiciona números ao display quando um botão de número é clicado.

**O que essa função deve fazer:**
1. Receber qual número foi clicado
2. Chamar `updateDisplay()` com esse número

**Exemplo de sintaxe:**
```javascript
function appendNumber(number) {
  updateDisplay(???);
  // O que você deve passar para updateDisplay?
}
```

**Perguntas guiadoras:**
- Qual parâmetro a função deve receber?
- Como você usa a função `updateDisplay()` que criou antes?

**Dica:** Mantenha as funções pequenas e focadas em uma coisa.

---

### **Requisito 5: Função para Escolher Operação**

**O que fazer:**
Crie uma função que armazena a operação e prepara para o segundo número.

**O que essa função deve fazer:**
1. Guardar o primeiro número (do display)
2. Guardar qual operação foi escolhida
3. Indicar que o próximo número digitado é novo
4. Opcionalmente: se já tem uma operação armazenada, calcular o resultado antes

**Exemplo de sintaxe:**
```javascript
function chooseOperation(op) {
  if (display.value === '') return;
  
  firstNumber = ???;
  operation = op;
  shouldResetDisplay = true;
  // O que você coloca no firstNumber?
}
```

**Perguntas guiadoras:**
- Onde você pega o primeiro número? (Do display!)
- Como você guarda a operação?
- Como você avisa que o próximo número é novo?
- O que fazer se o usuário clicou em duas operações seguidas?

**Dica:** Use `parseFloat()` ou `Number()` para converter texto em número.

---

### **Requisito 6: Função para Calcular**

**O que fazer:**
Crie a função que faz o cálculo matemático final.

**O que essa função deve fazer:**
1. Pegar o segundo número (do display)
2. Fazer a operação usando `firstNumber`, `operation` e `secondNumber`
3. Mostrar o resultado no display
4. Resetar o estado para uma nova conta

**Exemplo de sintaxe:**
```javascript
function calculate() {
  const secondNumber = parseFloat(display.value);
  let result;

  if (operation === '+') {
    result = firstNumber + secondNumber;
  } else if (operation === '-') {
    result = ???;
    // Complete para as outras operações
  }
  // ... mais operações

  display.value = result;
  firstNumber = null;
  operation = null;
}
```

**Perguntas guiadoras:**
- Como você pega o segundo número?
- Qual operação fazer baseado no valor de `operation`?
- Como você limpa o estado após o cálculo?
- O que fazer se não há operação definida?

**Dica:** Use `if/else` ou `switch` para as diferentes operações.

---

### **Requisito 7: Função para Limpar**

**O que fazer:**
Crie uma função que limpa tudo quando o botão "C" é clicado.

**O que essa função deve fazer:**
1. Resetar o display para "0"
2. Limpar todas as variáveis de estado
3. Preparar para uma nova conta

**Exemplo de sintaxe:**
```javascript
function clearDisplay() {
  display.value = '0';
  firstNumber = ???;
  operation = ???;
  shouldResetDisplay = false;
}
```

**Perguntas guiadoras:**
- Qual deve ser o valor inicial de cada variável?

**Dica:** Você já sabe como inicializar as variáveis (Requisito 2).

---

### **Requisito 8: Adicionar Eventos aos Botões**

**O que fazer:**
Adicione eventos de clique aos botões para chamar as funções corretas.

**Para cada tipo de botão:**

**Botões de número:**
```javascript
numButtons.forEach(button => {
  button.addEventListener('click', function() {
    appendNumber(???);
    // O que você deve passar?
  });
});
```

**Botões de operação:**
```javascript
operationButtons.forEach(button => {
  button.addEventListener('click', function() {
    chooseOperation(???);
    // Qual é o valor/operação do botão?
  });
});
```

**Botão de igual:**
```javascript
equalsButton.addEventListener('click', ???);
// O que deve ser chamado?
```

**Botão de limpar:**
```javascript
clearButton.addEventListener('click', ???);
// O que deve ser chamado?
```

**Perguntas guiadoras:**
- Como você pega o valor/texto do botão que foi clicado?
- Como você passa esse valor para a função?
- `button.textContent` ou `button.value` - qual usar?

**Dica:** `this.textContent` dentro de um evento retorna o texto do botão.

---

## ✅ Critérios de Completude

Seu projeto está **100% completo** quando:

- [ ] Requisito 1: Todos os elementos estão selecionados
- [ ] Requisito 2: Variáveis de estado criadas
- [ ] Requisito 3: Função `updateDisplay()` funciona
- [ ] Requisito 4: Números aparecem no display ao clicar
- [ ] Requisito 5: Operações são armazenadas corretamente
- [ ] Requisito 6: Cálculos são realizados e resultado mostrado
- [ ] Requisito 7: Botão "C" limpa tudo
- [ ] Requisito 8: Todos os eventos estão funcionando
- [ ] A calculadora funciona para: 5 + 3, 10 - 2, 4 × 6, 8 ÷ 2
- [ ] Não há erros no console do navegador

---

## 🚀 Extras (Desafios Opcionais)

### **Extra 1: Suporte a Números Decimais**

Faça a calculadora aceitar números com ponto decimal (ex: 3.14).

**Perguntas guiadoras:**
- O botão de decimal (`.`) já existe no HTML
- Como você impede múltiplos pontos no mesmo número?
- Quando você deve permitir um novo ponto?

**Dica:** Verifique se o display já contém um ponto antes de adicionar outro.

---

### **Extra 2: Operação Contínua**

Faça a calculadora calcular enquanto o usuário digita operações seguidas.

**Exemplo:** 5 + 3 + 2 = (deve mostrar 10, não 5)

**Perguntas guiadoras:**
- Quando o usuário clica em uma nova operação, há uma operação anterior?
- Se sim, calcule primeiro, depois armazene a nova operação

**Dica:** Na função `chooseOperation()`, verifique se `operation` já tem um valor.

---

### **Extra 3: Histórico de Cálculos**

Exiba os últimos cálculos realizados em uma lista abaixo da calculadora.

**Dica:** Crie um array para armazenar histórico e atualize a página sempre que um cálculo é feito.

---

## 📁 Estrutura do Projeto

```
calculator/
├── index.html          # HTML da aplicação (não modificar)
├── styles/
│   └── style.css       # Estilos CSS (não modificar)
├── scripts/
│   └── main.js         # Seu código JavaScript
└── README.md           # Este guia
```

---

## 💡 Dicas de Aprendizado

1. **Teste incrementalmente** - Implementar um requisito por vez
2. **Use o Console** (`F12`) para:
   - Testar suas funções manualmente
   - Ver mensagens de erro
   - Exibir o estado da calculadora
3. **Entenda o estado** - A chave dessa calculadora é saber quando armazenar e quando usar cada valor
4. **Operações separadas** - Crie funções pequenas e específicas
5. **Não tenha medo de erros** - Erros ajudam a aprender

---

## 📖 Recursos Úteis

- [MDN - Eventos](https://developer.mozilla.org/pt-BR/docs/Learn/JavaScript/Building_blocks/Events)
- [MDN - String, Number e conversões](https://developer.mozilla.org/pt-BR/docs/Learn/JavaScript/First_steps/Strings)
- [MDN - Operadores Aritméticos](https://developer.mozilla.org/pt-BR/docs/Learn/JavaScript/First_steps/Math)
- [MDN - querySelectorAll](https://developer.mozilla.org/pt-BR/docs/Web/API/Document/querySelectorAll)

---

**Bom trabalho! 🎉**
