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
  whatsapp: '',

  // Frase embaixo do nome
  frase: 'Verduras, temperos e legumes colhidos no dia, direto da nossa horta em Porto Velho para a sua mesa.',

  // Três informações rápidas que aparecem no topo
  avisos: ['Colhido no dia', 'Entrega de manhã em 2 pontos', 'Pix, dinheiro ou cartão'],

  // Formas de pagamento que aparecem no pedido
  pagamentos: ['Pix', 'Dinheiro', 'Cartão na entrega'],

  // Texto do rodapé
  horario: 'Pedidos até as 18h do dia anterior à entrega',

  /* -------------------------------------------------------------------
     PONTOS DE ENTREGA
     Onde você leva os pedidos. A pessoa escolhe o ponto e o site mostra
     só os dias daquele ponto.
     nome:    como o ponto aparece no site
     local:   endereço ou ponto de referência
     dias:    dias da semana por extenso, entre aspas e separados por vírgula:
              'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado', 'domingo'
     horario: o horário da entrega naquele ponto. Ex.: 'das 7h às 9h'
     mapa:    link do Google Maps do local (opcional; deixe '' se não quiser)
     Para ter mais um ponto, copie um bloco { ... } inteiro com a vírgula.
     ------------------------------------------------------------------- */
  pontosEntrega: [
    {
      nome: 'Ponto 1',
      local: 'Escreva aqui o endereço ou um ponto de referência',
      dias: ['segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'],
      horario: 'das 7h às 9h',
      mapa: '',
    },
    {
      nome: 'Ponto 2',
      local: 'Escreva aqui o endereço ou um ponto de referência',
      dias: ['terça', 'quinta'],
      horario: 'das 7h30 às 9h',
      mapa: '',
    },
  ],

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
