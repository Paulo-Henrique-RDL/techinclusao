export default [
  {
    id: "q1",
    enunciado: "Um seletor de classe em CSS começa com qual símbolo?",
    alternativas: [
      { id: "a", texto: "." },
      { id: "b", texto: "#" },
      { id: "c", texto: "@" },
      { id: "d", texto: "&" },
    ],
    correta: "a",
    explicacao:
      "O ponto indica uma classe. Por exemplo, .aviso vale para os elementos com class=\"aviso\". O símbolo # indica um id.",
  },
  {
    id: "q2",
    enunciado: "Um seletor de id em CSS começa com qual símbolo?",
    alternativas: [
      { id: "a", texto: "#" },
      { id: "b", texto: "." },
      { id: "c", texto: "%" },
      { id: "d", texto: "*" },
    ],
    correta: "a",
    explicacao:
      "O símbolo # indica um id. Por exemplo, #menu vale para o elemento com id=\"menu\". O ponto indica uma classe.",
  },
  {
    id: "q3",
    enunciado: "Qual propriedade CSS define a cor do texto?",
    alternativas: [
      { id: "a", texto: "color" },
      { id: "b", texto: "text-color" },
      { id: "c", texto: "font-color" },
      { id: "d", texto: "background" },
    ],
    correta: "a",
    explicacao:
      "No CSS, a propriedade color define a cor do texto. A propriedade background cuida do fundo. As outras opções não existem no CSS.",
  },
  {
    id: "q4",
    enunciado: "Qual propriedade CSS define a fonte usada no texto?",
    alternativas: [
      { id: "a", texto: "font-family" },
      { id: "b", texto: "text-family" },
      { id: "c", texto: "font-name" },
      { id: "d", texto: "style-font" },
    ],
    correta: "a",
    explicacao:
      "A propriedade font-family define a fonte do texto, como Arial. As outras opções não são propriedades do CSS.",
  },
  {
    id: "q5",
    enunciado: "Qual propriedade CSS define a cor de fundo de um elemento?",
    alternativas: [
      { id: "a", texto: "background-color" },
      { id: "b", texto: "color-back" },
      { id: "c", texto: "bg-color" },
      { id: "d", texto: "fill-color" },
    ],
    correta: "a",
    explicacao:
      "A propriedade background-color define a cor de fundo. Em inglês, \"background\" significa fundo. As outras opções não são propriedades do CSS.",
  },
];
