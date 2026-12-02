export default [
  {
    id: "q1",
    enunciado: "Qual tag cria um formulário em HTML?",
    alternativas: [
      { id: "a", texto: "<form>" },
      { id: "b", texto: "<input-group>" },
      { id: "c", texto: "<send>" },
      { id: "d", texto: "<data>" },
    ],
    correta: "a",
    explicacao:
      "A tag <form> cria o formulário e reúne seus campos e botões. As outras opções não criam um formulário no HTML.",
  },
  {
    id: "q2",
    enunciado: "Dentro de um formulário, um campo de texto simples é criado com:",
    alternativas: [
      { id: "a", texto: "<input type=\"text\">" },
      { id: "b", texto: "<text-field>" },
      { id: "c", texto: "<field>" },
      { id: "d", texto: "<write>" },
    ],
    correta: "a",
    explicacao:
      "A tag <input> cria um campo, e type=\"text\" diz que ele recebe texto simples. As outras opções não são tags do HTML.",
  },
  {
    id: "q3",
    enunciado: "O botão que envia os dados de um formulário normalmente usa:",
    alternativas: [
      { id: "a", texto: "<button type=\"submit\">" },
      { id: "b", texto: "<send-form>" },
      { id: "c", texto: "<enviar>" },
      { id: "d", texto: "<ok>" },
    ],
    correta: "a",
    explicacao:
      "O type=\"submit\" faz o botão enviar os dados do formulário. As outras opções não são tags do HTML.",
  },
  {
    id: "q4",
    enunciado: "Um campo para digitar uma senha usa qual tipo de input?",
    alternativas: [
      { id: "a", texto: "<input type=\"password\">" },
      { id: "b", texto: "<input type=\"secret\">" },
      { id: "c", texto: "<input type=\"hidden\">" },
      { id: "d", texto: "<input type=\"key\">" },
    ],
    correta: "a",
    explicacao:
      "O type=\"password\" esconde na tela o que a pessoa digita. Já o type=\"hidden\" esconde o campo inteiro, então não serve para digitar a senha.",
  },
  {
    id: "q5",
    enunciado: "A tag <label> em um formulário serve para:",
    alternativas: [
      { id: "a", texto: "Associar um texto descritivo a um campo do formulário" },
      { id: "b", texto: "Enviar o formulário" },
      { id: "c", texto: "Criar uma imagem" },
      { id: "d", texto: "Definir a cor de fundo" },
    ],
    correta: "a",
    explicacao:
      "<label> dá nome a um campo, por exemplo \"E-mail\". Ligado ao campo, ele ajuda quem usa leitor de tela. Quem envia os dados é o botão de envio.",
  },
];
