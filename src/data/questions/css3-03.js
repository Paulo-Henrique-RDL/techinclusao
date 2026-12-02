export default [
  {
    id: "q1",
    enunciado: "O 'modelo de caixas' (box model) do CSS descreve:",
    alternativas: [
      { id: "a", texto: "As camadas de conteúdo, preenchimento, borda e margem de um elemento" },
      { id: "b", texto: "As cores disponíveis no CSS" },
      { id: "c", texto: "Os tipos de fonte" },
      { id: "d", texto: "Os formatos de vídeo suportados" },
    ],
    correta: "a",
    explicacao:
      "No CSS, cada elemento é tratado como uma caixa. De dentro para fora, ela tem conteúdo, preenchimento, borda e margem.",
  },
  {
    id: "q2",
    enunciado: "A propriedade 'padding' controla:",
    alternativas: [
      { id: "a", texto: "O espaço interno entre o conteúdo e a borda do elemento" },
      { id: "b", texto: "A cor do texto" },
      { id: "c", texto: "O espaço fora do elemento, entre ele e os vizinhos" },
      { id: "d", texto: "O tamanho da fonte" },
    ],
    correta: "a",
    explicacao:
      "O padding é o espaço dentro da caixa, entre o conteúdo e a borda. O espaço de fora, até os vizinhos, é a margin.",
  },
  {
    id: "q3",
    enunciado: "A propriedade 'margin' controla:",
    alternativas: [
      { id: "a", texto: "O espaço externo entre o elemento e os elementos vizinhos" },
      { id: "b", texto: "A cor de fundo" },
      { id: "c", texto: "O espaço interno do elemento" },
      { id: "d", texto: "O idioma da página" },
    ],
    correta: "a",
    explicacao:
      "A margin é o espaço do lado de fora da borda e afasta o elemento dos vizinhos. O espaço interno é o padding.",
  },
  {
    id: "q4",
    enunciado: "A propriedade 'border' serve para:",
    alternativas: [
      { id: "a", texto: "Adicionar uma borda visível ao redor do elemento" },
      { id: "b", texto: "Definir a fonte do texto" },
      { id: "c", texto: "Esconder o elemento" },
      { id: "d", texto: "Criar um link" },
    ],
    correta: "a",
    explicacao:
      "A border desenha uma linha em volta do elemento, entre o padding e a margin. Ela não muda a fonte nem cria links.",
  },
  {
    id: "q5",
    enunciado: "As propriedades 'width' e 'height' controlam:",
    alternativas: [
      { id: "a", texto: "A largura e a altura do elemento" },
      { id: "b", texto: "A posição do elemento na tela" },
      { id: "c", texto: "A cor do texto" },
      { id: "d", texto: "O tipo de fonte" },
    ],
    correta: "a",
    explicacao:
      "width define a largura, e height define a altura. Para mudar a posição ou a cor do texto, usamos outras propriedades.",
  },
];
