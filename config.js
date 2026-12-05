/* =====================================================================
   CONFIGURAÇÃO DA HORTA  —  é só este arquivo que você precisa mexer
   ---------------------------------------------------------------------
   Regras para não quebrar o site:
   • Texto sempre entre aspas simples:  'Alface crespa'
   • Preço com PONTO, sem R$:  3.50  (não use 3,50)
   • Cada produto fica entre { } e termina com vírgula.
   • Se o site parar de mostrar os produtos, aparece um aviso dizendo a
     linha com problema. Quase sempre é uma vírgula ou aspa faltando.
   ===================================================================== */

const HORTA = {

  // Nome que aparece no topo do site e na mensagem do WhatsApp
  nome: 'Horta Bem Verde',

  // Seu WhatsApp: só números, com 55 + DDD + número. Ex.: '5569912345678'
  // Deixe '' (vazio) enquanto não quiser colocar: aí a pessoa escolhe o contato.
  whatsapp: '',

  // Frase embaixo do nome
  frase: 'Verduras, temperos e legumes colhidos no dia, direto da nossa horta em Porto Velho para a sua mesa.',

  // Três informações rápidas que aparecem no topo
  avisos: ['Colhido no dia', 'Entrega na terça e na sexta', 'Pix, dinheiro ou cartão'],

  // Taxa de entrega em reais. Coloque 0 para entrega grátis.
  taxaEntrega: 3,

  // Formas de pagamento que aparecem no pedido
  pagamentos: ['Pix', 'Dinheiro', 'Cartão na entrega'],

  // Texto do rodapé
  horario: 'Pedidos até as 18h do dia anterior à entrega',

  /* -------------------------------------------------------------------
     PRODUTOS
     nome:     como aparece no site
     tipo:     grupo do filtro (Folhas, Temperos, Legumes, Kits... pode criar outros)
     preco:    valor com ponto. Ex.: 2.50
     unidade:  pé, maço, bandeja, 500 g, kg...
     foto:     caminho da foto dentro da pasta "fotos". Ex.: 'fotos/alface.jpg'
               O nome tem que ser IGUAL ao do arquivo (maiúsculas contam).
     descricao: frase curta
     esgotado: true  → aparece "Esgotado hoje" e não deixa pedir
     destaque: 'Mais pedido' → etiqueta vermelha na foto (ou apague a linha)
     Para tirar um produto, apague o bloco { ... }, inclusive a vírgula.
     Para adicionar, copie um bloco inteiro e troque os dados.
     ------------------------------------------------------------------- */
  produtos: [
    {
      nome: 'Alface crespa',
      tipo: 'Folhas',
      preco: 3.00,
      unidade: 'pé',
      foto: 'fotos/alface-crespa.svg',
      descricao: 'Folhas macias, colhida de manhã.',
    },
    {
      nome: 'Alface americana',
      tipo: 'Folhas',
      preco: 4.00,
      unidade: 'pé',
      foto: 'fotos/alface-americana.svg',
      descricao: 'Crocante, ótima para sanduíche.',
    },
    {
      nome: 'Rúcula',
      tipo: 'Folhas',
      preco: 3.00,
      unidade: 'maço',
      foto: 'fotos/rucula.svg',
      descricao: 'Sabor picante, folhas novas.',
    },
    {
      nome: 'Couve manteiga',
      tipo: 'Folhas',
      preco: 3.00,
      unidade: 'maço',
      foto: 'fotos/couve.svg',
      descricao: 'Folhas largas, boa para refogar.',
    },
    {
      nome: 'Jambu',
      tipo: 'Folhas',
      preco: 4.00,
      unidade: 'maço',
      foto: 'fotos/jambu.svg',
      descricao: 'Para tacacá e pato no tucupi.',
    },
    {
      nome: 'Chicória do Pará',
      tipo: 'Temperos',
      preco: 2.50,
      unidade: 'maço',
      foto: 'fotos/chicoria.svg',
      descricao: 'O coentrão da cozinha do Norte.',
    },
    {
      nome: 'Cheiro-verde',
      tipo: 'Temperos',
      preco: 2.50,
      unidade: 'maço',
      foto: 'fotos/cheiro-verde.svg',
      descricao: 'Salsinha e cebolinha juntinhas.',
    },
    {
      nome: 'Pimenta de cheiro',
      tipo: 'Temperos',
      preco: 3.00,
      unidade: 'pote',
      foto: 'fotos/pimenta-de-cheiro.svg',
      descricao: 'Aromática e sem ardor forte.',
    },
    {
      nome: 'Tomate cereja',
      tipo: 'Legumes',
      preco: 6.00,
      unidade: 'bandeja',
      foto: 'fotos/tomate-cereja.svg',
      descricao: 'Docinho, bandeja de 300 g.',
    },
    {
      nome: 'Pimentão verde',
      tipo: 'Legumes',
      preco: 4.00,
      unidade: '3 unid.',
      foto: 'fotos/pimentao.svg',
      descricao: 'Firme e brilhante.',
    },
    {
      nome: 'Quiabo',
      tipo: 'Legumes',
      preco: 5.00,
      unidade: '500 g',
      foto: 'fotos/quiabo.svg',
      descricao: 'Novinho, sem fiapo.',
    },
    {
      nome: 'Maxixe',
      tipo: 'Legumes',
      preco: 5.00,
      unidade: '500 g',
      foto: 'fotos/maxixe.svg',
      descricao: 'Bom para refogado e salada.',
      esgotado: true,
    },
    {
      nome: 'Kit salada',
      tipo: 'Kits',
      preco: 10.00,
      unidade: 'kit',
      foto: 'fotos/kit-salada.svg',
      descricao: 'Alface, rúcula, tomate cereja e cheiro-verde.',
      destaque: 'Mais pedido',
    },
  ],
};
