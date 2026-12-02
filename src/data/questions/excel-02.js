export default [
  {
    id: "q1",
    enunciado: "Como deixar o valor de uma célula em negrito?",
    alternativas: [
      { id: "a", texto: "Selecionar a célula e aplicar negrito na aba Página Inicial" },
      { id: "b", texto: "Apagar e digitar tudo em maiúsculas" },
      { id: "c", texto: "Não é possível formatar células" },
      { id: "d", texto: "Só funciona em fórmulas" },
    ],
    correta: "a",
    explicacao:
      "Selecione a célula e clique no botão de negrito, na aba Página Inicial. Escrever em letras maiúsculas não deixa o texto em negrito.",
  },
  {
    id: "q2",
    enunciado: "Para que serve mudar a cor de fundo de uma célula?",
    alternativas: [
      { id: "a", texto: "Destacar visualmente informações importantes" },
      { id: "b", texto: "Corrigir erros de fórmula" },
      { id: "c", texto: "Ordenar os dados automaticamente" },
      { id: "d", texto: "Salvar a planilha" },
    ],
    correta: "a",
    explicacao:
      "A cor de fundo chama a atenção para células importantes. Ela muda só a aparência: não corrige fórmulas nem ordena os dados.",
  },
  {
    id: "q3",
    enunciado: "Como ajustar a largura de uma coluna para caber o conteúdo?",
    alternativas: [
      { id: "a", texto: "Arrastar a borda do cabeçalho da coluna" },
      { id: "b", texto: "Apagar a coluna" },
      { id: "c", texto: "Trocar o nome do arquivo" },
      { id: "d", texto: "Não é possível ajustar colunas" },
    ],
    correta: "a",
    explicacao:
      "Arraste a borda direita do cabeçalho da coluna, perto da letra, até o conteúdo caber. Não é preciso apagar a coluna.",
  },
  {
    id: "q4",
    enunciado: "O formato de número 'Moeda' serve para:",
    alternativas: [
      { id: "a", texto: "Exibir valores com o símbolo monetário (ex.: R$)" },
      { id: "b", texto: "Transformar números em texto" },
      { id: "c", texto: "Apagar decimais automaticamente" },
      { id: "d", texto: "Ordenar colunas" },
    ],
    correta: "a",
    explicacao:
      "O formato Moeda mostra o número como dinheiro, por exemplo R$ 10,00. O valor continua sendo um número e pode ser usado em contas.",
  },
  {
    id: "q5",
    enunciado: "Mesclar células serve para:",
    alternativas: [
      { id: "a", texto: "Unir duas ou mais células em uma só, geralmente para títulos" },
      { id: "b", texto: "Excluir dados duplicados" },
      { id: "c", texto: "Criar um gráfico" },
      { id: "d", texto: "Proteger a planilha com senha" },
    ],
    correta: "a",
    explicacao:
      "Mesclar transforma células vizinhas em uma só, o que é útil para títulos. Cuidado: se várias tiverem conteúdo, o Excel mantém só o da célula superior esquerda.",
  },
];
