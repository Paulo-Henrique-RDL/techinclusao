export default [
  {
    id: "q1",
    enunciado: "Para ativar o Flexbox em um elemento, qual propriedade é usada?",
    alternativas: [
      { id: "a", texto: "display: flex" },
      { id: "b", texto: "position: flex" },
      { id: "c", texto: "flex: on" },
      { id: "d", texto: "layout: flex" },
    ],
    correta: "a",
    explicacao:
      "O Flexbox é ativado com display: flex no elemento que contém os itens. As outras opções não são válidas no CSS.",
  },
  {
    id: "q2",
    enunciado: "A propriedade 'justify-content' no Flexbox controla:",
    alternativas: [
      { id: "a", texto: "O alinhamento dos itens no eixo principal" },
      { id: "b", texto: "A cor dos itens" },
      { id: "c", texto: "O tamanho da fonte" },
      { id: "d", texto: "A borda dos itens" },
    ],
    correta: "a",
    explicacao:
      "justify-content alinha os itens ao longo do eixo principal. Na direção padrão, em linha, esse eixo é o horizontal.",
  },
  {
    id: "q3",
    enunciado: "A propriedade 'align-items' no Flexbox controla:",
    alternativas: [
      { id: "a", texto: "O alinhamento dos itens no eixo transversal (cruzado)" },
      { id: "b", texto: "A ordem dos elementos no HTML" },
      { id: "c", texto: "O link de navegação" },
      { id: "d", texto: "A cor de fundo da página" },
    ],
    correta: "a",
    explicacao:
      "align-items alinha os itens no eixo que cruza o principal. Com os itens em linha, esse eixo é o vertical.",
  },
  {
    id: "q4",
    enunciado: "O que o Flexbox facilita, na prática?",
    alternativas: [
      { id: "a", texto: "Alinhar e distribuir elementos dentro de um container" },
      { id: "b", texto: "Corrigir erros de ortografia" },
      { id: "c", texto: "Criar fórmulas matemáticas" },
      { id: "d", texto: "Enviar formulários" },
    ],
    correta: "a",
    explicacao:
      "O Flexbox ajuda a alinhar itens e a dividir o espaço entre eles. Ele cuida só da organização visual da página.",
  },
  {
    id: "q5",
    enunciado: "A propriedade 'flex-direction' define:",
    alternativas: [
      { id: "a", texto: "Se os itens ficam em linha ou em coluna" },
      { id: "b", texto: "A cor dos itens" },
      { id: "c", texto: "O tamanho da fonte" },
      { id: "d", texto: "O idioma da página" },
    ],
    correta: "a",
    explicacao:
      "flex-direction define a direção dos itens: row coloca em linha e column coloca em coluna. Cor e tamanho da letra usam outras propriedades.",
  },
];
