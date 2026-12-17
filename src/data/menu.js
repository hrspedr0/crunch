// Cardápio da Crunch! — conteúdo fictício (projeto de portfólio).
// Todo texto e preço do site vem daqui; nunca fixar nos componentes.
// Preços em centavos (inteiros) para evitar erro de arredondamento.
// "Nº\u00A07": espaço não separável, para o número nunca ir sozinho para a linha seguinte.

export const marca = {
  nome: 'Crunch!',
  slogan: 'Toda mordida tem som.',
  selo: 'Aprovado pela Autoridade do Sabor',
  seloAnel: ['Aprovado pela', 'Autoridade do Sabor'], // metade de cima e de baixo do carimbo
  aviso: 'A Crunch! é uma hamburgueria fictícia, criada para um projeto de portfólio.',
  // PROVISÓRIO: recorte do JPG (`npm run logo:recorte`) até o logo vetorizado chegar.
  logo: { src: '/logos/logo-oficial-recorte.webp', largura: 1000, altura: 723 },
}

// Textos de interface e das seções. Aprovados pelo Pedro.
export const textos = {
  pularParaConteudo: 'Pular para o conteúdo',
  navegacao: {
    rotulo: 'Navegação principal',
    menu: 'Menu',
    links: [
      { href: '#colecao', texto: 'Coleção' },
      { href: '#linhas', texto: 'Cardápio' },
      { href: '#sobre', texto: 'Sobre' },
      { href: '#onde-estamos', texto: 'Onde estamos' },
    ],
  },
  carrinho: {
    botao: 'Carrinho',
    itens: (n) => (n === 1 ? '1 item' : `${n} itens`),
  },
  hero: {
    cta: 'Ver a coleção',
    imagemAlt:
      'Esquina da cidade numa noite de chuva. A vitrine da Crunch! é a única luz acesa, e um hambúrguer brilha sob a luminária.',
    imagens: {
      desktop: { src: '/hero/hero-desktop.webp', largura: 2576, altura: 1449 },
      mobile: { src: '/hero/hero-mobile.webp', largura: 1449, altura: 2576 },
    },
  },
  colecao: {
    titulo: 'A Coleção',
    intro: 'Quatro revistas, quatro personagens, quatro molhos secretos. Escolha a sua edição.',
    linhaDe: (estilo) => `Linha ${estilo}`,
  },
  linha: {
    personagem: 'Personagem',
    molho: 'Molho secreto',
    lanches: 'Lanches',
  },
  adicionar: 'Adicionar',
  adicionarRotulo: (nome) => `Adicionar ${nome} ao pedido`,
  extras: {
    titulo: 'Extras',
    intro: 'Para acompanhar qualquer revista.',
    destaque: 'Crossover', // selo do item em destaque
  },
  sobre: {
    titulo: 'A origem secreta',
    // Cada item é um requadro da HQ.
    requadros: [
      'Numa esquina esquecida da cidade, uma chapa velha chiava sozinha.',
      'Toda noite, o chapeiro desenhava os pedidos em vez de anotar.',
      'Cada lanche virou um personagem. Cada personagem ganhou um molho secreto.',
      'Hoje são quatro revistas e uma única regra: toda mordida tem som.',
    ],
  },
  ondeEstamos: {
    titulo: 'Onde estamos',
    enderecoTitulo: 'Endereço',
    horariosTitulo: 'Horários',
    contatoTitulo: 'Pedidos',
  },
  rodape: {
    rotuloRedes: 'Redes sociais',
  },
}

// PENDENTE: cidade/UF e número do WhatsApp (Pedro fornece).
export const local = {
  endereco: ['Rua das Onomatopeias, 7', 'Centro — Cidade/UF'],
  horarios: [
    { dias: 'Terça a domingo', horas: '18h às 23h30' },
    { dias: 'Segunda', horas: 'fechado' },
  ],
  whatsapp: {
    numero: '', // só dígitos, com DDI e DDD (ex.: 55119...). Número só para testes.
    texto: 'WhatsApp a definir',
  },
}

export const linhas = [
  {
    id: 'noir',
    titulo: 'Prova Nº\u00A07',
    estilo: 'Noir',
    balao: 'sussurro',
    // Na banca, a capa do noir é a P&B (só o produto em cor).
    // recorte: a revista dentro da foto, em px da imagem (sem o fundo em volta).
    capa: {
      src: '/capas/capa-noir-prova-n7-pb.webp',
      largura: 1752,
      altura: 2336,
      recorte: { x: 108, y: 120, largura: 1528, altura: 2127 },
      alt: 'Capa em preto e branco de Prova Nº\u00A07: o Detetive Fumaça, de chapéu e sobretudo, segura a garrafa do molho, a única coisa em cor.',
    },
    personagem: {
      papel: 'O detetive', // rótulo do quadro (caixa-alta via CSS)
      nome: 'Detetive Fumaça',
      descricao: 'Sobretudo, chapéu e poucas palavras. Ele sempre encontra a última pista.',
    },
    molho: {
      nome: 'Prova Nº\u00A07',
      descricao: 'Barbecue escuro e defumado, com toque de café e páprica defumada.',
      frase: 'Sete ingredientes. Nenhuma testemunha.',
    },
    lanches: [
      {
        id: 'caso-encerrado',
        nome: 'Caso Encerrado',
        descricao: 'Blend 180 g, cheddar defumado, bacon, cebola caramelizada no café, Prova Nº\u00A07, pão australiano.',
        preco: 4200,
      },
      {
        id: 'alibi',
        nome: 'Álibi',
        descricao: 'Duplo smash, queijo prato, picles, Prova Nº\u00A07, brioche preto.',
        preco: 3800,
      },
      {
        id: 'sem-testemunhas',
        nome: 'Sem Testemunhas',
        descricao: 'Burger de costela 180 g, provolone, cebola crispy, Prova Nº\u00A07.',
        preco: 4600,
      },
    ],
  },
  {
    id: 'punk',
    titulo: 'Ruiva Pimenta',
    estilo: 'Punk',
    balao: 'grito',
    capa: {
      src: '/capas/capa-punk-ruiva-pimenta.webp',
      largura: 1632,
      altura: 2476,
      recorte: { x: 16, y: 20, largura: 1600, altura: 2436 },
      alt: 'Capa de Ruiva Pimenta: a punk de moicano vermelho salta com a guitarra numa mão e a garrafa do molho Grito na outra.',
    },
    personagem: {
      papel: 'A rebelde', // rótulo do quadro (caixa-alta via CSS)
      nome: 'Ruiva Pimenta',
      descricao: 'Moicano, jaqueta de couro e guitarra nas costas. Ela não fala: grita.',
    },
    molho: {
      nome: 'Grito',
      descricao: 'Picante, com pimenta e chipotle, rosa-choque por causa da beterraba.',
      frase: 'Arde. E não pede desculpa.',
    },
    lanches: [
      {
        id: 'mosh',
        nome: 'Mosh',
        descricao: 'Blend 160 g, pepper jack, jalapeño, Grito, brioche.',
        preco: 3900,
      },
      {
        id: 'anarquia',
        nome: 'Anarquia',
        descricao: 'Frango empanado picante, salada de repolho roxo, Grito.',
        preco: 3600,
      },
      {
        id: 'distorcao',
        nome: 'Distorção',
        descricao: 'Duplo smash, cheddar, bacon, geleia de pimenta, Grito.',
        preco: 4100,
      },
    ],
  },
  {
    id: 'pop',
    titulo: 'Kapow!',
    estilo: 'Pop',
    balao: 'fala',
    capa: {
      src: '/capas/capa-pop-kapow.webp',
      largura: 1752,
      altura: 2336,
      recorte: { x: 186, y: 124, largura: 1380, altura: 2109 },
      alt: 'Capa de As Aventuras de Kapow!: o herói de máscara e capa vermelha ergue a garrafa do molho Kapow!.',
    },
    personagem: {
      papel: 'O herói', // rótulo do quadro (caixa-alta via CSS)
      // PENDENTE: herói se chama "Kapow!" (como na capa) ou "Super Cheddar"?
      nome: 'Kapow!',
      descricao: 'Capa vermelha, sorriso confiante e uma missão: salvar a sua fome.',
    },
    molho: {
      nome: 'Kapow!',
      descricao: 'Cheddar cremoso com mostarda e mel, amarelo vivo.',
      frase: 'Uma mordida. Missão cumprida.',
    },
    lanches: [
      {
        id: 'kapow-classico',
        nome: 'Kapow! Clássico',
        descricao: 'Blend 150 g, cheddar, alface, tomate, Kapow!.',
        preco: 3400,
      },
      {
        id: 'bang-bang',
        nome: 'Bang Bang',
        descricao: 'Duplo smash, cheddar, bacon, anéis de cebola, Kapow!.',
        preco: 4000,
      },
      {
        id: 'super-smash',
        nome: 'Super Smash',
        descricao: 'Triplo smash, cheddar duplo, cebola na chapa, Kapow!.',
        preco: 4400,
      },
    ],
  },
  {
    id: 'infantil',
    titulo: 'As Aventuras de Pipo',
    estilo: 'Infantil',
    balao: 'pensamento',
    capa: {
      src: '/capas/capa-infantil-pipo.webp',
      largura: 1752,
      altura: 2336,
      recorte: { x: 207, y: 214, largura: 1314, altura: 1968 },
      alt: 'Capa de As Aventuras de Pipo: o menino de óculos de aviador abraça a garrafa do molho Nuvem e sonha que voa.',
    },
    personagem: {
      papel: 'O sonhador', // rótulo do quadro (caixa-alta via CSS)
      nome: 'Pipo',
      descricao: 'Oito anos, óculos de aviador e uma toalha de capa. Um dia ele ainda vai voar.',
    },
    molho: {
      nome: 'Nuvem',
      descricao: 'Maionese de ketchup suave e adocicada, sem nenhuma picância.',
      frase: 'Sonhar dá fome.',
    },
    brinde: 'Todo lanche da linha vem com um adesivo do Pipo.',
    lanches: [
      {
        id: 'pipo-junior',
        nome: 'Pipo Júnior',
        descricao: 'Burger 90 g, queijo, Nuvem, pão macio.',
        preco: 2600,
      },
      {
        id: 'voo-rasante',
        nome: 'Voo Rasante',
        descricao: 'Dois mini burgers com queijo e Nuvem.',
        preco: 2800,
      },
      {
        id: 'heroi-da-nuvem',
        nome: 'Herói da Nuvem',
        descricao: 'Burger de frango 100 g, queijo, Nuvem.',
        preco: 2700,
      },
    ],
  },
]

export const extras = [
  {
    id: 'batatas',
    titulo: 'Batatas',
    itens: [
      {
        id: 'batata-crunch',
        nome: 'Batata Crunch!',
        descricao: 'Palito crocante com sal e páprica.',
        preco: 1600,
      },
      {
        id: 'batata-cheddar-bacon',
        nome: 'Batata Cheddar & Bacon',
        descricao: 'Coberta com cheddar cremoso e bacon crocante.',
        preco: 2400,
      },
      {
        id: 'batata-4-molhos',
        nome: 'Batata dos 4 Molhos',
        descricao: 'Porção grande com Prova Nº\u00A07, Grito, Kapow! e Nuvem para mergulhar.',
        preco: 2900,
        destaque: true, // em destaque nos Extras
      },
    ],
  },
  {
    id: 'bebidas',
    titulo: 'Refrigerantes',
    itens: [
      {
        id: 'refri-lata',
        nome: 'Refrigerante lata 350 ml',
        descricao: 'Sabor a escolher na observação do pedido.',
        preco: 700,
      },
      {
        id: 'refri-2l',
        nome: 'Refrigerante 2 L',
        descricao: 'Sabor a escolher na observação do pedido.',
        preco: 1500,
      },
    ],
  },
]

export const formatarPreco = (centavos) =>
  (centavos / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
