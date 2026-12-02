export default [
  {
    id: "q1",
    enunciado: "Qual tag é usada para inserir uma imagem?",
    alternativas: [
      { id: "a", texto: "<img>" },
      { id: "b", texto: "<picture-src>" },
      { id: "c", texto: "<image-file>" },
      { id: "d", texto: "<src>" },
    ],
    correta: "a",
    explicacao:
      "A tag <img> coloca uma imagem na página. O src é usado dentro dela para indicar o arquivo, mas não é uma tag.",
  },
  {
    id: "q2",
    enunciado: "O atributo 'alt' de uma imagem serve para:",
    alternativas: [
      { id: "a", texto: "Descrever a imagem para acessibilidade e caso ela não carregue" },
      { id: "b", texto: "Definir a cor da imagem" },
      { id: "c", texto: "Aumentar o tamanho da imagem" },
      { id: "d", texto: "Criar um link automático" },
    ],
    correta: "a",
    explicacao:
      "O alt descreve a imagem para quem usa leitor de tela. Esse texto também aparece se a imagem não carregar. Ele não muda cor nem tamanho.",
  },
  {
    id: "q3",
    enunciado: "O atributo 'src' na tag <img> indica:",
    alternativas: [
      { id: "a", texto: "O caminho (endereço) do arquivo de imagem" },
      { id: "b", texto: "O texto alternativo" },
      { id: "c", texto: "O título da página" },
      { id: "d", texto: "A cor de fundo" },
    ],
    correta: "a",
    explicacao:
      "O src diz ao navegador onde está o arquivo da imagem. O texto alternativo fica em outro atributo, o alt.",
  },
  {
    id: "q4",
    enunciado: "Qual tag permite incorporar um vídeo diretamente em HTML5?",
    alternativas: [
      { id: "a", texto: "<video>" },
      { id: "b", texto: "<movie>" },
      { id: "c", texto: "<media>" },
      { id: "d", texto: "<film>" },
    ],
    correta: "a",
    explicacao:
      "A tag <video> coloca um vídeo na página. As outras opções não são tags do HTML.",
  },
  {
    id: "q5",
    enunciado: "Qual tag permite incorporar um áudio em HTML5?",
    alternativas: [
      { id: "a", texto: "<audio>" },
      { id: "b", texto: "<sound>" },
      { id: "c", texto: "<music>" },
      { id: "d", texto: "<mp3>" },
    ],
    correta: "a",
    explicacao:
      "A tag <audio> coloca um som na página. MP3 é um formato de arquivo de áudio, e não uma tag do HTML.",
  },
];
