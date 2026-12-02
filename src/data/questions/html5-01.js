export default [
  {
    id: "q1",
    enunciado: "O que é a Web (World Wide Web)?",
    alternativas: [
      { id: "a", texto: "Um sistema de páginas interligadas, acessadas pela internet" },
      { id: "b", texto: "Um programa de planilhas" },
      { id: "c", texto: "Um tipo de cabo de rede" },
      { id: "d", texto: "Um antivírus" },
    ],
    correta: "a",
    explicacao:
      "A Web é um conjunto de páginas ligadas umas às outras por links. Usamos a internet para acessá-las. Ela não é um programa, um cabo ou um antivírus.",
  },
  {
    id: "q2",
    enunciado: "O que é HTML?",
    alternativas: [
      { id: "a", texto: "A linguagem usada para estruturar o conteúdo de páginas web" },
      { id: "b", texto: "Um programa de edição de vídeo" },
      { id: "c", texto: "Um tipo de vírus" },
      { id: "d", texto: "Um navegador de internet" },
    ],
    correta: "a",
    explicacao:
      "HTML é a linguagem que organiza o conteúdo da página, como títulos, textos e imagens. O navegador é o programa que lê o HTML e mostra a página.",
  },
  {
    id: "q3",
    enunciado: "O que é uma 'tag' (elemento) em HTML?",
    alternativas: [
      { id: "a", texto: "Uma marcação que define uma parte do conteúdo da página" },
      { id: "b", texto: "Um tipo de imagem" },
      { id: "c", texto: "Um arquivo de música" },
      { id: "d", texto: "Um endereço de e-mail" },
    ],
    correta: "a",
    explicacao:
      "A tag marca o que cada parte da página é. Por exemplo, <p> marca um parágrafo. Imagens e músicas são arquivos que podem aparecer na página.",
  },
  {
    id: "q4",
    enunciado: "Toda página HTML deve começar com qual declaração?",
    alternativas: [
      { id: "a", texto: "<!DOCTYPE html>" },
      { id: "b", texto: "<html-start>" },
      { id: "c", texto: "#html5" },
      { id: "d", texto: "<page>" },
    ],
    correta: "a",
    explicacao:
      "<!DOCTYPE html> vem na primeira linha e avisa ao navegador que a página usa HTML atual. As outras opções não são a declaração do HTML.",
  },
  {
    id: "q5",
    enunciado: "Qual tag representa o conteúdo visível de uma página HTML?",
    alternativas: [
      { id: "a", texto: "<body>" },
      { id: "b", texto: "<head>" },
      { id: "c", texto: "<meta>" },
      { id: "d", texto: "<title>" },
    ],
    correta: "a",
    explicacao:
      "O que aparece dentro da página fica no <body>. O <head> guarda informações sobre ela, como as de <meta> e <title>. O <title> aparece na aba do navegador.",
  },
];
