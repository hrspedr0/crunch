// Cardápio da Crunch! — conteúdo fictício (projeto de portfólio).
// Todo texto e preço do site vem daqui; nunca fixar nos componentes.
// Preços em centavos (inteiros) para evitar erro de arredondamento.

export const marca = {
  nome: 'Crunch!',
  slogan: 'Toda mordida tem som.',
  selo: 'Aprovado pela Autoridade do Sabor',
}

export const linhas = [
  {
    id: 'noir',
    titulo: 'Prova Nº 7',
    estilo: 'Noir',
    balao: 'sussurro',
    personagem: {
      nome: 'Detetive Fumaça',
      descricao: 'Sobretudo, chapéu e poucas palavras. Ele sempre encontra a última pista.',
    },
    molho: {
      nome: 'Prova Nº 7',
      descricao: 'Barbecue escuro e defumado, com toque de café e páprica defumada.',
      frase: 'Sete ingredientes. Nenhuma testemunha.',
    },
    lanches: [
      {
        id: 'caso-encerrado',
        nome: 'Caso Encerrado',
        descricao: 'Blend 180 g, cheddar defumado, bacon, cebola caramelizada no café, Prova Nº 7, pão australiano.',
        preco: 4200,
      },
      {
        id: 'alibi',
        nome: 'Álibi',
        descricao: 'Duplo smash, queijo prato, picles, Prova Nº 7, brioche preto.',
        preco: 3800,
      },
      {
        id: 'sem-testemunhas',
        nome: 'Sem Testemunhas',
        descricao: 'Burger de costela 180 g, provolone, cebola crispy, Prova Nº 7.',
        preco: 4600,
      },
    ],
  },
  {
    id: 'punk',
    titulo: 'Ruiva Pimenta',
    estilo: 'Punk',
    balao: 'grito',
    personagem: {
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
    personagem: {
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
    personagem: {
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
        descricao: 'Porção grande com Prova Nº 7, Grito, Kapow! e Nuvem para mergulhar.',
        preco: 2900,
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
