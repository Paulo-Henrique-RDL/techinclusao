export default [
  {
    id: "q1",
    enunciado: "O que significa um site 'responsivo'?",
    alternativas: [
      { id: "a", texto: "Ele se adapta bem a diferentes tamanhos de tela, como celular e computador" },
      { id: "b", texto: "Ele responde e-mails automaticamente" },
      { id: "c", texto: "Ele carrega mais rápido sempre" },
      { id: "d", texto: "Ele não usa CSS" },
    ],
    correta: "a",
    explicacao:
      "Um site responsivo se ajusta ao tamanho da tela, do celular ao computador. Isso não quer dizer que ele carregue mais rápido, e esse ajuste é feito com CSS.",
  },
  {
    id: "q2",
    enunciado: "Uma 'media query' em CSS serve para:",
    alternativas: [
      { id: "a", texto: "Aplicar estilos diferentes conforme o tamanho da tela" },
      { id: "b", texto: "Tocar um vídeo" },
      { id: "c", texto: "Criar uma tabela" },
      { id: "d", texto: "Validar um formulário" },
    ],
    correta: "a",
    explicacao:
      "A media query aplica estilos quando uma condição é atendida, como uma largura de tela. Por exemplo, pode deixar o menu diferente no celular.",
  },
  {
    id: "q3",
    enunciado: "Por que a maioria do público de inclusão digital acessa sites pelo celular?",
    alternativas: [
      { id: "a", texto: "Porque o celular costuma ser o dispositivo mais acessível para muitas pessoas" },
      { id: "b", texto: "Porque computadores não existem mais" },
      { id: "c", texto: "Porque sites não funcionam em computadores" },
      { id: "d", texto: "Não há relação com acessibilidade" },
    ],
    correta: "a",
    explicacao:
      "Para muitas pessoas, o celular é mais fácil de ter do que um computador, e pode ser o único meio de acessar a internet. Por isso, os sites devem funcionar bem nele.",
  },
  {
    id: "q4",
    enunciado: "A meta tag 'viewport' no HTML ajuda a:",
    alternativas: [
      { id: "a", texto: "Controlar como a página se ajusta à largura da tela do dispositivo" },
      { id: "b", texto: "Trocar a cor do site" },
      { id: "c", texto: "Enviar formulários" },
      { id: "d", texto: "Criar animações" },
    ],
    correta: "a",
    explicacao:
      "A meta tag viewport faz a página usar a largura da tela do aparelho. Sem ela, o site pode aparecer muito pequeno no celular.",
  },
  {
    id: "q5",
    enunciado: "Usar unidades relativas (como % ou rem) em vez de valores fixos ajuda a:",
    alternativas: [
      { id: "a", texto: "Tornar o layout mais flexível em diferentes tamanhos de tela" },
      { id: "b", texto: "Impedir que o site seja acessado no celular" },
      { id: "c", texto: "Deixar o texto sempre do mesmo tamanho em qualquer tela" },
      { id: "d", texto: "Remover a necessidade de CSS" },
    ],
    correta: "a",
    explicacao:
      "Unidades relativas se ajustam a uma referência: % costuma seguir o elemento de fora, e rem segue a letra base da página. Assim, o layout fica mais flexível.",
  },
];
