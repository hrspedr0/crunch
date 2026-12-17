# Crunch! — site da hamburgueria

## Contexto
- Tipo: pessoal (portfólio, cliente fictício). Agilidade, mas com acabamento de projeto comercial.
- Objetivo: mostrar uma hamburgueria com identidade de HQ (noir, punk, pop, infantil) e levar o visitante a montar um pedido.
- CTA principal: montar o pedido no carrinho e enviar pelo WhatsApp.
- Conceito: cada linha do cardápio é uma "revista" com personagem, balão, paleta e molho secreto próprios. O hambúrguer é sempre o que está "iluminado".

## Stack
- React + Vite. CSS puro com variáveis (CSS Modules ou um arquivo por seção). Sem Tailwind, UI kits ou libs de animação sem pedir antes.
- Estado do carrinho: Context + useReducer, persistido em localStorage.
- Envio do pedido: link `https://wa.me/<número>?text=<mensagem codificada>`. Nada é enviado a servidor.
- Deploy: Vercel ou Netlify.

## Estrutura de pastas
```
crunch/
├── public/
│   ├── logos/        # SVG/PNG transparentes (oficial + 4 linhas + ícone)
│   ├── capas/        # capas das 4 revistas em WebP
│   └── fontes/       # woff2 licenciadas
├── src/
│   ├── components/   # Header, CartDrawer, BurgerCard, Balao, Selo...
│   ├── sections/     # Hero, Colecao, Linha, Sobre, OndeEstamos, Footer
│   ├── context/      # CartContext.jsx
│   ├── data/         # menu.js (linhas, molhos, lanches, preços)
│   ├── styles/       # tokens.css, textures.css, temas por linha
│   └── App.jsx
├── CLAUDE.md
└── PLAN.md
```

## Direção visual (decidida — não alterar sem pedir)
- Cores fixas: ketchup #D62828, mostarda #F2B705, nanquim #141414, creme #F4EAD5.
- Noir: #0F1E2E / #1F4E5F (balão de sussurro, tracejado). Capa P&B, só o produto colorido.
- Punk: #FF2E88 / #8A8A8A (balão de grito, rasgado).
- Pop: #00AEEF / #E6007E (balão de fala oval, retícula CMYK).
- Infantil: #7EC8E3 / #8FD9A8 (balão de pensamento, nuvem).
- Vermelho e mostarda marcam SEMPRE o que é clicável (preço, adicionar, pedir).
- Tipografia (alternativas livres, SIL OFL, woff2 em `public/fontes`, só subconjunto latin): Bowlby One (títulos), Comic Neue 700 em caixa-alta (balões e legendas, só textos curtos), Old Standard TT 400/400 itálico/700 (texto corrido), Bangers (onomatopeias). Logo é imagem.
  - O º/ª dos títulos vem da Old Standard TT 700 (face "Ordinal Crunch" com `unicode-range`), porque o da Bowlby One deforma.
  - Bowlby One é larga: títulos usam tamanho fluido pelo contêiner (`clamp()` com `cqi`), nunca pela tela, e nada pode vazar em 360 px.
- Texturas em CSS (retícula com radial-gradient, papel, fora de registro). Nunca atrás de texto pequeno.
- Mobile-first; testar em 360 px.

## Regras
- Trabalhar um degrau do PLAN.md por vez; não adiantar degraus.
- HTML semântico; contraste mínimo 4,5:1; alt em imagens com conteúdo; foco visível.
- Respeitar `prefers-reduced-motion` em toda animação.
- Imagens em WebP com width/height e lazy loading abaixo da dobra.
- Conteúdo (lanches, preços, textos) só em `src/data/menu.js`, nunca fixo nos componentes.
- Não usar personagens, logos ou selos reais de terceiros (Comics Code, editoras etc.).
- Não criar arquivos fora da estrutura acima sem perguntar.
- Ao fim de cada degrau: resumir o que mudou e atualizar o status no PLAN.md.
