/* =====================================================================
   CONFIGURAÇÃO DA HORTA  —  é só este arquivo que você precisa mexer
   ---------------------------------------------------------------------
   Regras para não quebrar o site:
   • Texto sempre entre aspas simples:  'Pepino'
   • Preço com PONTO, sem R$:  3.50  (não use 3,50)
   • Cada linha termina com vírgula.
   • Linhas que começam com // são só explicação: o site ignora.
   ===================================================================== */

const HORTA = {

  // Nome que aparece no topo do site e na mensagem do WhatsApp
  nome: 'Horta Bem Verde',

  // Seu WhatsApp: só números, com 55 + DDD + número. Ex.: '5569912345678'
  // Vazio ('') = a pessoa escolhe o contato no WhatsApp.
  whatsapp: '5569993995445',

  // Frase embaixo do nome
  frase: 'Verduras, temperos e legumes colhidos no dia, direto da nossa horta em Porto Velho para a sua mesa.',

  // Três informações rápidas que aparecem no topo
  avisos: ['Colhido no dia', 'Entrega na terça e na sexta', 'Pix, dinheiro ou cartão'],

  // Taxa de entrega em reais. 0 = entrega grátis.
  taxaEntrega: 0,

  // Formas de pagamento que aparecem no pedido
  pagamentos: ['Pix', 'Dinheiro', 'Cartão na entrega'],

  // Texto do rodapé
  horario: 'Pedidos até as 18h do dia anterior à entrega',

  /* -------------------------------------------------------------------
     PRODUTOS
     As fotos abaixo ainda são desenhos (.svg).
     Quando tiver a sua foto: envie o arquivo para o GitHub e troque a
     linha  foto: '....svg',  pela linha que está no comentário logo abaixo dela.
     ------------------------------------------------------------------- */
  produtos: [
    {
      nome: 'Pepino',
      tipo: 'Legumes',
      preco: 5.00,
      unidade: 'kg',
      foto: 'pepino.svg',
      // Sua foto: envie pepino.jpg para o GitHub e troque a linha de cima por:  foto: 'pepino.jpg',
      descricao: 'Fresquinho e crocante, bom para salada.',
    },
    {
      nome: 'Maxixe',
      tipo: 'Legumes',
      preco: 5.00,
      unidade: '500 g',
      foto: 'maxixe.svg',
      // Sua foto: envie maxixe.jpg para o GitHub e troque a linha de cima por:  foto: 'maxixe.jpg',
      descricao: 'Bom para refogado e salada.',
    },
    {
      nome: 'Cheiro-verde',
      tipo: 'Temperos',
      preco: 2.50,
      unidade: 'maço',
      foto: 'cheiro-verde.svg',
      // Sua foto: envie cheiro-verde.jpg para o GitHub e troque a linha de cima por:  foto: 'cheiro-verde.jpg',
      descricao: 'Salsinha e cebolinha juntinhas.',
    },
    {
      nome: 'Couve manteiga',
      tipo: 'Folhas',
      preco: 3.00,
      unidade: 'maço',
      foto: 'couve.svg',
      // Sua foto: envie couve.jpg para o GitHub e troque a linha de cima por:  foto: 'couve.jpg',
      descricao: 'Folhas largas, boa para refogar.',
    },
    {
      nome: 'Pimenta de cheiro',
      tipo: 'Temperos',
      preco: 3.00,
      unidade: 'pote',
      foto: 'pimenta-de-cheiro.svg',
      // Sua foto: envie pimenta-de-cheiro.jpg para o GitHub e troque a linha de cima por:  foto: 'pimenta-de-cheiro.jpg',
      descricao: 'Aromática e sem ardor forte.',
    },
  ],

  // EXTRAS que você pode pôr dentro de qualquer produto, logo abaixo da linha foto:
  //   esgotado: true,                     → aparece "Esgotado hoje" e não deixa pedir
  //   destaque: 'Mais pedido',            → etiqueta vermelha na foto
  //   giro: { arquivo: 'pepino-360.jpg', quadros: 24, colunas: 6 },   → botão "Girar 360°"
  //        (essa linha do giro a ferramenta de fotos escreve pronta para você copiar)
};
