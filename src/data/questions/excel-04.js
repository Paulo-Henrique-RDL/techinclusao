export default [
  {
    id: "q1",
    enunciado: "O que a função SOMA faz?",
    alternativas: [
      { id: "a", texto: "Soma os valores de um intervalo de células" },
      { id: "b", texto: "Conta quantas células têm texto" },
      { id: "c", texto: "Ordena os dados" },
      { id: "d", texto: "Apaga valores duplicados" },
    ],
    correta: "a",
    explicacao:
      "A função SOMA soma os números das células escolhidas. Por exemplo, =SOMA(A1:A5) soma os valores de A1 até A5.",
  },
  {
    id: "q2",
    enunciado: "Qual função calcula a média de um conjunto de valores?",
    alternativas: [
      { id: "a", texto: "=MÉDIA(intervalo)" },
      { id: "b", texto: "=SOMA(intervalo)" },
      { id: "c", texto: "=CONT.SE(intervalo)" },
      { id: "d", texto: "=MÁXIMO(intervalo)" },
    ],
    correta: "a",
    explicacao:
      "A função MÉDIA soma os valores e divide o total pela quantidade de números. SOMA só soma, CONT.SE conta e MÁXIMO mostra o maior valor.",
  },
  {
    id: "q3",
    enunciado: "A função MÁXIMO serve para:",
    alternativas: [
      { id: "a", texto: "Encontrar o maior valor de um intervalo" },
      { id: "b", texto: "Contar quantos valores existem" },
      { id: "c", texto: "Somar todos os valores" },
      { id: "d", texto: "Formatar a célula" },
    ],
    correta: "a",
    explicacao:
      "A função MÁXIMO mostra o maior número do intervalo. Entre 4, 9 e 7, por exemplo, o resultado é 9. Ela não soma nem conta os valores.",
  },
  {
    id: "q4",
    enunciado: "A função SE (condicional) permite:",
    alternativas: [
      { id: "a", texto: "Testar uma condição e retornar um valor diferente para cada resultado" },
      { id: "b", texto: "Somar automaticamente todas as colunas" },
      { id: "c", texto: "Trocar a cor da planilha" },
      { id: "d", texto: "Apagar linhas vazias" },
    ],
    correta: "a",
    explicacao:
      "A função SE faz um teste e mostra um resultado se for verdadeiro e outro se for falso. Por exemplo, ela pode mostrar \"Aprovado\" ou \"Reprovado\".",
  },
  {
    id: "q5",
    enunciado: "A função CONT.SE serve para:",
    alternativas: [
      { id: "a", texto: "Contar quantas células atendem a uma condição" },
      { id: "b", texto: "Multiplicar valores" },
      { id: "c", texto: "Ordenar uma coluna" },
      { id: "d", texto: "Inserir um gráfico" },
    ],
    correta: "a",
    explicacao:
      "CONT.SE conta só as células que seguem a condição escolhida. Por exemplo, pode contar quantas notas são maiores que 7.",
  },
];
