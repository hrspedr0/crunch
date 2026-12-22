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
  // `sizes` fica em cada componente (o logo aparece em 3 tamanhos: cabeçalho, hero e rodapé).
  logo: {
    src: '/logos/logo-oficial-recorte-720.webp',
    srcset:
      '/logos/logo-oficial-recorte-240.webp 240w, /logos/logo-oficial-recorte-480.webp 480w, /logos/logo-oficial-recorte-720.webp 720w',
    largura: 720,
    altura: 520,
  },
}

// Título, descrição e prévia do link. Entram no HTML pelo vite.config.js (o endereço do site
// vem de VITE_SITE_URL). Mudou a imagem ou o slogan? `npm run og`.
export const seo = {
  titulo: 'Crunch! — Hamburgueria em quadrinhos',
  descricao:
    'Uma hamburgueria com alma de HQ: quatro revistas, quatro personagens e quatro molhos secretos. Monte seu pedido. Projeto fictício de portfólio.',
  imagem: {
    src: '/og.jpg',
    largura: 1200,
    altura: 630,
    alt: 'Logo da Crunch! numa noite de chuva, ao lado da vitrine acesa com um hambúrguer. Legenda: "Toda mordida tem som."',
  },
}

// Textos de interface e das seções. Aprovados pelo Pedro.
export const textos = {
  // Estouram em rodízio sobre o botão "Adicionar" (só visual).
  onomatopeias: ['CRUNCH!', 'NHAC!', 'CROC!'],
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
    adicionado: (nome) => `${nome} adicionado ao pedido.`,
    removido: (nome) => `${nome} removido do pedido.`,
    // Gaveta
    titulo: 'Seu pedido',
    fechar: 'Fechar',
    fecharRotulo: 'Fechar o carrinho',
    vazio: 'Nenhum lanche por aqui ainda.',
    vazioDica: 'Escolha uma revista e toque em "Adicionar".',
    verCardapio: 'Ver o cardápio',
    listaRotulo: 'Itens do pedido',
    quantidade: 'Quantidade',
    diminuir: (nome) => `Diminuir a quantidade de ${nome}`,
    aumentar: (nome) => `Aumentar a quantidade de ${nome}`,
    remover: 'Remover',
    removerRotulo: (nome) => `Remover ${nome} do pedido`,
    observacao: 'Observação',
    observacaoDica: 'Ex.: sem cebola, sabor do refri',
    total: 'Total',
    // Dados do cliente
    dadosTitulo: 'Seus dados',
    nome: 'Seu nome',
    recebimento: 'Como quer receber?',
    modos: { retirada: 'Retirada no balcão', entrega: 'Entrega' },
    endereco: 'Endereço de entrega',
    enderecoDica: 'Rua, número, complemento e bairro.',
    taxaEntrega: 'A taxa de entrega é combinada no WhatsApp.',
    pagamento: 'Como quer pagar?',
    // O cartão é passado na hora de receber: o rótulo acompanha retirada/entrega.
    pagamentos: {
      pix: () => 'Pix',
      cartao: (modo) => (modo === 'entrega' ? 'Cartão na entrega' : 'Cartão na retirada'),
      dinheiro: () => 'Dinheiro',
    },
    troco: 'Troco para quanto?',
    trocoDica: 'Opcional. Ex.: 100',
    erroPagamento: 'Escolha a forma de pagamento.',
    erroTroco: 'Use só o valor, como 100 ou 100,50.',
    erroTrocoMenor: (total) => `O valor precisa cobrir o total de ${total}.`,
    erroNome: 'Diga seu nome para chamarmos você.',
    erroEndereco: 'Para entrega, precisamos do endereço.',
    pedir: 'Pedir pelo WhatsApp',
    privacidade: 'Seus dados ficam só neste aparelho e vão apenas na mensagem do WhatsApp.',
    // Esvaziar (com confirmação) e depois de pedir
    esvaziar: 'Esvaziar carrinho',
    esvaziarPergunta: 'Tirar todos os itens do carrinho?',
    esvaziarSim: 'Sim, esvaziar',
    cancelar: 'Cancelar',
    esvaziado: 'Carrinho esvaziado.',
    enviadoTitulo: 'Pedido enviado?',
    enviadoTexto: 'Se a mensagem não foi enviada, volte ao pedido: seus itens continuam aqui.',
    novoPedido: 'Começar novo pedido',
    // Modo demonstração (sem número configurado)
    demoTitulo: 'Modo demonstração',
    demoTexto:
      'Este site é um portfólio e não tem um WhatsApp de verdade. Esta é a mensagem que seria enviada:',
    demoMensagemRotulo: 'Mensagem do pedido',
    copiar: 'Copiar mensagem',
    copiado: 'Mensagem copiada.',
    erroCopiar: 'Não deu para copiar. Selecione o texto e copie à mão.',
    voltar: 'Voltar ao pedido',
    // Mensagem do WhatsApp (*negrito* e _itálico_ são formatação do WhatsApp)
    mensagem: {
      titulo: 'Pedido Crunch!',
      nome: 'Nome',
      retirada: 'Retirada no balcão',
      entrega: 'Entrega',
      pagamento: 'Pagamento',
      troco: (valor) => `troco para ${valor}`,
      obs: 'Obs.',
      total: 'Total',
      taxa: 'Taxa de entrega a combinar.',
    },
  },
  hero: {
    cta: 'Ver a coleção',
    imagemAlt:
      'Esquina da cidade numa noite de chuva. A vitrine da Crunch! é a única luz acesa, e um hambúrguer brilha sob a luminária.',
    // `npm run webp`. É o LCP: o vite.config.js põe um preload de cada versão no HTML,
    // com o mesmo media/srcset/sizes, para o download começar antes do JavaScript.
    // `media` é a mesma consulta do Hero.css; `sizes` acompanha a largura do quadro.
    imagens: {
      desktop: {
        src: '/hero/hero-desktop-1280.webp',
        srcset: '/hero/hero-desktop-1280.webp 1280w, /hero/hero-desktop-1920.webp 1920w, /hero/hero-desktop-2576.webp 2576w',
        sizes: '(min-width: 93rem) 90rem, calc(100vw - 3rem)',
        largura: 2576,
        altura: 1449,
      },
      mobile: {
        media: '(max-width: 47.99rem) and (orientation: portrait)',
        src: '/hero/hero-mobile-720.webp',
        srcset: '/hero/hero-mobile-720.webp 720w, /hero/hero-mobile-1080.webp 1080w, /hero/hero-mobile-1449.webp 1449w',
        sizes: 'calc(100vw - 1.5rem)',
        largura: 1449,
        altura: 2576,
      },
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
    // Cada item é um requadro da HQ. `cena` escolhe o desenho (CenaOrigem.jsx),
    // `som` é a onomatopeia desenhada nele e `alt` descreve a ilustração.
    requadros: [
      {
        cena: 'esquina',
        legenda: 'Numa esquina esquecida da cidade, uma chapa velha chiava sozinha.',
        som: 'Tssss',
        alt: 'Rua escura à noite. Numa janela acesa, uma chapa solta fumaça.',
      },
      {
        cena: 'comandas',
        legenda: 'Toda noite, o chapeiro desenhava os pedidos em vez de anotar.',
        alt: 'Comandas penduradas na cozinha, com um hambúrguer, uma batata e um refrigerante desenhados a lápis.',
      },
      {
        cena: 'molhos',
        legenda: 'Cada lanche virou um personagem. Cada personagem ganhou um molho secreto.',
        alt: 'Quatro garrafas de molho fantasiadas: de chapéu de detetive, de moicano, de máscara e capa, e de óculos de aviador.',
      },
      {
        cena: 'mordida',
        legenda: 'Hoje são quatro revistas e uma única regra: toda mordida tem som.',
        som: 'Crunch!',
        alt: 'Um hambúrguer mordido brilha na frente de quatro revistas coloridas.',
      },
    ],
  },
  ondeEstamos: {
    titulo: 'Onde estamos',
    enderecoTitulo: 'Endereço',
    horariosTitulo: 'Horários',
    pedidosTitulo: 'Pedidos',
    pedidosTexto: 'Monte o pedido aqui no site e envie pelo WhatsApp.',
    pedir: 'Fazer meu pedido',
    mapa: {
      alt: 'Mapa ilustrado do quarteirão: um X marca a Crunch! na esquina da Rua das Onomatopeias com a Travessa do Balão.',
      rua: 'Rua das Onomatopeias',
      travessa: 'Travessa do Balão',
      marcador: 'É aqui!',
      legenda: 'Mapa fora de escala. A fome é em tamanho real.',
    },
  },
  rodape: {
    horarioRotulo: 'Horário de funcionamento',
  },
  // Política de privacidade (dialog aberto pelo rodapé). Precisa bater com o que o
  // código faz: ver a persistência e a mensagem em context/carrinho.js.
  privacidade: {
    abrir: 'Política de privacidade',
    titulo: 'Política de privacidade',
    fechar: 'Fechar',
    apagar: 'Apagar meus dados deste aparelho',
    apagarPergunta: 'Apagar nome, endereço, pagamento e carrinho? Não dá para desfazer.',
    apagarSim: 'Sim, apagar',
    cancelar: 'Cancelar',
    apagado: 'Pronto! Seus dados e o carrinho foram apagados deste aparelho.',
    resumo:
      'Seu nome, seu endereço e sua forma de pagamento ficam só no seu aparelho e vão apenas na mensagem do WhatsApp.',
    blocos: [
      {
        titulo: 'O que fica no aparelho',
        texto:
          'Para você não digitar tudo de novo, o navegador guarda nome, endereço, forma de pagamento, troco, itens do carrinho e observações. Nada disso é enviado a um servidor nosso.',
      },
      {
        titulo: 'O que vai no WhatsApp',
        texto:
          'Ao tocar em "Pedir pelo WhatsApp", o pedido e os seus dados entram numa mensagem pronta. Ela só é enviada se você confirmar no WhatsApp, que tem a própria política de privacidade. No modo demonstração, a mensagem só aparece na tela.',
      },
      {
        titulo: 'O que não fazemos',
        texto:
          'O site não pede número de cartão, não cobra nada e não usa cookies, anúncios nem ferramentas de rastreamento.',
      },
      {
        titulo: 'Como apagar',
        texto:
          'O botão "Apagar meus dados deste aparelho", no fim desta janela, apaga de uma vez nome, endereço, pagamento e o carrinho inteiro. Já "Esvaziar carrinho" tira só os itens, as observações e o troco. Mensagens já enviadas se apagam no próprio WhatsApp.',
      },
      {
        titulo: 'Projeto fictício',
        texto:
          'A Crunch! não existe e nenhum pedido é preparado. Se for testar, prefira dados inventados.',
      },
    ],
  },
}

// O número do WhatsApp NÃO fica aqui: vem de VITE_WHATSAPP no .env.local (ver .env.example).
export const local = {
  endereco: ['Rua das Onomatopeias, 7', 'Centro, Goiânia — GO'],
  horarios: [
    { dias: 'Terça a domingo', horas: '18h às 23h30' },
    { dias: 'Segunda', horas: 'fechado' },
  ],
  // Versão curta, no lugar dos números do código de barras do rodapé.
  horarioCurto: 'TER–DOM 18H–23H30',
}

export const linhas = [
  {
    id: 'noir',
    titulo: 'Prova Nº\u00A07',
    estilo: 'Noir',
    balao: 'sussurro',
    // Na banca, a capa do noir é a P&B (só o produto em cor).
    // Capas: `npm run webp` já corta o fundo da foto em volta da revista.
    capa: {
      src: '/capas/capa-noir-prova-n7-pb-768.webp',
      srcset: '/capas/capa-noir-prova-n7-pb-288.webp 288w, /capas/capa-noir-prova-n7-pb-576.webp 576w, /capas/capa-noir-prova-n7-pb-768.webp 768w',
      largura: 768,
      altura: 1069,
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
      src: '/capas/capa-punk-ruiva-pimenta-768.webp',
      srcset: '/capas/capa-punk-ruiva-pimenta-288.webp 288w, /capas/capa-punk-ruiva-pimenta-576.webp 576w, /capas/capa-punk-ruiva-pimenta-768.webp 768w',
      largura: 768,
      altura: 1169,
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
      src: '/capas/capa-pop-kapow-768.webp',
      srcset: '/capas/capa-pop-kapow-288.webp 288w, /capas/capa-pop-kapow-576.webp 576w, /capas/capa-pop-kapow-768.webp 768w',
      largura: 768,
      altura: 1174,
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
      src: '/capas/capa-infantil-pipo-768.webp',
      srcset: '/capas/capa-infantil-pipo-288.webp 288w, /capas/capa-infantil-pipo-576.webp 576w, /capas/capa-infantil-pipo-768.webp 768w',
      largura: 768,
      altura: 1150,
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

// O espaço depois de "R$" é sempre não separável (nem todo navegador garante isso sozinho).
export const formatarPreco = (centavos) =>
  (centavos / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }).replace(/\s/g, '\u00A0')
