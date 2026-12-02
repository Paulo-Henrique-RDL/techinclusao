export default [
  {
    id: "q1",
    enunciado: "Qual tag é usada para criar um link para outra página?",
    alternativas: [
      { id: "a", texto: "<a href=\"...\">" },
      { id: "b", texto: "<link-to>" },
      { id: "c", texto: "<go>" },
      { id: "d", texto: "<url>" },
    ],
    correta: "a",
    explicacao:
      "A tag <a> cria o link, e o href diz para onde ele leva. As outras opções não são tags do HTML.",
  },
  {
    id: "q2",
    enunciado: "O atributo 'href' de uma tag <a> define:",
    alternativas: [
      { id: "a", texto: "O destino (endereço) para onde o link leva" },
      { id: "b", texto: "A cor do texto" },
      { id: "c", texto: "O tamanho da fonte" },
      { id: "d", texto: "O idioma da página" },
    ],
    correta: "a",
    explicacao:
      "O href guarda o endereço que abre quando a pessoa clica no link. Cor e tamanho da letra são definidos com CSS.",
  },
  {
    id: "q3",
    enunciado: "A tag <nav> serve para indicar:",
    alternativas: [
      { id: "a", texto: "Um bloco de navegação, como um menu de links" },
      { id: "b", texto: "Uma imagem" },
      { id: "c", texto: "Um formulário" },
      { id: "d", texto: "Um vídeo" },
    ],
    correta: "a",
    explicacao:
      "<nav> marca a parte da página que reúne links de navegação, como o menu. Para imagem, formulário e vídeo, usamos outras tags.",
  },
  {
    id: "q4",
    enunciado: "A tag <header> geralmente representa:",
    alternativas: [
      { id: "a", texto: "O cabeçalho de uma página ou seção" },
      { id: "b", texto: "O rodapé da página" },
      { id: "c", texto: "Uma tabela" },
      { id: "d", texto: "Um botão" },
    ],
    correta: "a",
    explicacao:
      "<header> marca o cabeçalho, que fica no início de uma página ou seção e costuma ter título ou logo. Para o rodapé, usamos <footer>.",
  },
  {
    id: "q5",
    enunciado: "A tag <footer> geralmente representa:",
    alternativas: [
      { id: "a", texto: "O rodapé de uma página ou seção" },
      { id: "b", texto: "O menu principal" },
      { id: "c", texto: "Uma lista de compras" },
      { id: "d", texto: "Um vídeo em destaque" },
    ],
    correta: "a",
    explicacao:
      "<footer> marca o rodapé, que costuma ter contatos e direitos autorais. Para o menu principal, a tag indicada é <nav>.",
  },
];
