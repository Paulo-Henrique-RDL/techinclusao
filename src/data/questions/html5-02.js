export default [
  {
    id: "q1",
    enunciado: "Qual tag é usada para criar um parágrafo?",
    alternativas: [
      { id: "a", texto: "<p>" },
      { id: "b", texto: "<par>" },
      { id: "c", texto: "<texto>" },
      { id: "d", texto: "<div-p>" },
    ],
    correta: "a",
    explicacao:
      "A tag <p> cria um parágrafo. O nome vem da palavra inglesa \"paragraph\". As outras opções não são tags do HTML.",
  },
  {
    id: "q2",
    enunciado: "Para criar o título de maior destaque de uma página, usa-se:",
    alternativas: [
      { id: "a", texto: "<h1>" },
      { id: "b", texto: "<title-big>" },
      { id: "c", texto: "<top>" },
      { id: "d", texto: "<header-1>" },
    ],
    correta: "a",
    explicacao:
      "<h1> é o título principal da página. O número indica o nível, e 1 é o mais importante. As outras opções não existem no HTML.",
  },
  {
    id: "q3",
    enunciado: "As tags de título vão de <h1> até:",
    alternativas: [
      { id: "a", texto: "<h6>" },
      { id: "b", texto: "<h10>" },
      { id: "c", texto: "<h2>" },
      { id: "d", texto: "Não existe limite" },
    ],
    correta: "a",
    explicacao:
      "O HTML tem seis níveis de título, de <h1> a <h6>. O <h1> é o mais importante, e o <h6> é o último nível.",
  },
  {
    id: "q4",
    enunciado: "Qual tag cria uma lista não ordenada (com marcadores)?",
    alternativas: [
      { id: "a", texto: "<ul>" },
      { id: "b", texto: "<ol>" },
      { id: "c", texto: "<li-list>" },
      { id: "d", texto: "<list>" },
    ],
    correta: "a",
    explicacao:
      "<ul> cria uma lista com marcadores, em que a ordem não importa. <ol> também existe, mas cria uma lista numerada.",
  },
  {
    id: "q5",
    enunciado: "Dentro de <ul> ou <ol>, cada item da lista usa a tag:",
    alternativas: [
      { id: "a", texto: "<li>" },
      { id: "b", texto: "<item>" },
      { id: "c", texto: "<row>" },
      { id: "d", texto: "<td>" },
    ],
    correta: "a",
    explicacao:
      "Cada item da lista fica em uma tag <li>. A tag <td> também existe, mas serve para células de tabela.",
  },
];
