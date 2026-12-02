export default [
  {
    id: "q1",
    enunciado: "Toda fórmula no Excel começa com qual símbolo?",
    alternativas: [
      { id: "a", texto: "=" },
      { id: "b", texto: "#" },
      { id: "c", texto: "@" },
      { id: "d", texto: "%" },
    ],
    correta: "a",
    explicacao:
      "Comece a fórmula com o sinal de igual (=). É assim que o Excel entende que precisa calcular, em vez de só mostrar o texto digitado.",
  },
  {
    id: "q2",
    enunciado: "Qual fórmula soma o conteúdo das células A1 e A2?",
    alternativas: [
      { id: "a", texto: "=A1+A2" },
      { id: "b", texto: "=A1 A2" },
      { id: "c", texto: "soma(A1,A2)" },
      { id: "d", texto: "A1-A2=" },
    ],
    correta: "a",
    explicacao:
      "A fórmula começa com = e usa + para somar: =A1+A2. Nas outras opções, falta o sinal de igual no começo ou falta o sinal de mais.",
  },
  {
    id: "q3",
    enunciado: "Para multiplicar dois valores em uma fórmula, qual símbolo é usado?",
    alternativas: [
      { id: "a", texto: "*" },
      { id: "b", texto: "x" },
      { id: "c", texto: "&" },
      { id: "d", texto: "÷" },
    ],
    correta: "a",
    explicacao:
      "No Excel, o sinal de multiplicar é o asterisco (*). A letra x não faz a conta, e o símbolo & serve para juntar textos.",
  },
  {
    id: "q4",
    enunciado: "O que acontece se você mudar o valor de uma célula usada em uma fórmula?",
    alternativas: [
      { id: "a", texto: "O resultado da fórmula é recalculado automaticamente" },
      { id: "b", texto: "A fórmula é apagada" },
      { id: "c", texto: "Nada muda até salvar o arquivo" },
      { id: "d", texto: "A planilha trava" },
    ],
    correta: "a",
    explicacao:
      "Por padrão, o Excel refaz a conta assim que o valor muda. A fórmula continua na célula e não é preciso salvar para ver o novo resultado.",
  },
  {
    id: "q5",
    enunciado: "Para dividir um valor pelo outro, qual símbolo é usado numa fórmula?",
    alternativas: [
      { id: "a", texto: "/" },
      { id: "b", texto: "\\" },
      { id: "c", texto: "%" },
      { id: "d", texto: "-" },
    ],
    correta: "a",
    explicacao:
      "No Excel, a barra comum (/) divide um valor pelo outro. A barra invertida (\\) não serve para isso, o % indica porcentagem e o - faz subtração.",
  },
];
