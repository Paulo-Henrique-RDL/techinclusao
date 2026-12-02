export default [
  {
    id: "q1",
    enunciado: "Para que serve o CSS?",
    alternativas: [
      { id: "a", texto: "Estilizar a aparência de uma página HTML" },
      { id: "b", texto: "Estruturar o conteúdo da página" },
      { id: "c", texto: "Fazer cálculos matemáticos" },
      { id: "d", texto: "Enviar formulários" },
    ],
    correta: "a",
    explicacao:
      "O CSS cuida da aparência da página, como cores, letras e espaços. Quem organiza o conteúdo e cria os formulários é o HTML.",
  },
  {
    id: "q2",
    enunciado: "CSS é a sigla para:",
    alternativas: [
      { id: "a", texto: "Cascading Style Sheets" },
      { id: "b", texto: "Computer Style System" },
      { id: "c", texto: "Creative Sheet Structure" },
      { id: "d", texto: "Content Style Script" },
    ],
    correta: "a",
    explicacao:
      "CSS vem de Cascading Style Sheets, que em português significa \"folhas de estilo em cascata\". As outras têm as mesmas iniciais, mas não são o nome real.",
  },
  {
    id: "q3",
    enunciado: "Uma forma comum de ligar um arquivo CSS a uma página HTML é:",
    alternativas: [
      { id: "a", texto: "<link rel=\"stylesheet\" href=\"estilo.css\">" },
      { id: "b", texto: "<style-file src=\"estilo.css\">" },
      { id: "c", texto: "<css>estilo.css</css>" },
      { id: "d", texto: "<import>estilo.css</import>" },
    ],
    correta: "a",
    explicacao:
      "A tag <link> liga a página ao arquivo CSS: rel diz que é uma folha de estilo e href diz onde ela está. As outras opções não são tags do HTML.",
  },
  {
    id: "q4",
    enunciado: "Uma regra CSS é composta basicamente por:",
    alternativas: [
      { id: "a", texto: "Um seletor e um bloco de declarações entre chaves" },
      { id: "b", texto: "Apenas um número" },
      { id: "c", texto: "Uma tag HTML sozinha" },
      { id: "d", texto: "Um link para outra página" },
    ],
    correta: "a",
    explicacao:
      "O seletor diz o que será estilizado. As declarações, entre chaves, dizem como. Por exemplo, em p { color: red; }, o seletor é p.",
  },
  {
    id: "q5",
    enunciado: "Sem CSS, como uma página HTML normalmente aparece?",
    alternativas: [
      { id: "a", texto: "Com estilo visual básico e padrão do navegador" },
      { id: "b", texto: "Totalmente em branco" },
      { id: "c", texto: "Não é possível abrir a página" },
      { id: "d", texto: "Com animações automáticas" },
    ],
    correta: "a",
    explicacao:
      "Sem CSS próprio, o navegador usa seu estilo padrão. A página abre e mostra o conteúdo com uma aparência simples.",
  },
];
