# Crunch! — hamburgueria em quadrinhos

Site de uma hamburgueria fictícia com identidade de história em quadrinhos, feito para portfólio.
O visitante passeia por uma banca de revistas, escolhe os lanches e monta o pedido num carrinho que gera a mensagem para o WhatsApp.

**Site publicado:** [crunch-orcin.vercel.app](https://crunch-orcin.vercel.app)

> A Crunch! não existe. Nomes, endereço, preços e personagens são inventados.

## Conceito

Cada linha do cardápio é uma revista, com personagem, tipo de balão, paleta e molho secreto próprios.
Ao rolar a página, o site "troca de revista": muda a cor, a textura e o jeito de falar.
Em todas elas, o hambúrguer é o que está iluminado.

O slogan é **"Toda mordida tem som."**: o botão "Adicionar" estoura uma onomatopeia (CRUNCH!, NHAC!, CROC!).

## As 4 linhas

| Linha | Revista | Personagem | Balão | Molho secreto |
| --- | --- | --- | --- | --- |
| Noir | *Prova Nº 7* | Detetive Fumaça | sussurro, tracejado | Prova Nº 7: "Sete ingredientes. Nenhuma testemunha." |
| Punk | *Ruiva Pimenta* | Ruiva Pimenta | grito, rasgado | Grito: "Arde. E não pede desculpa." |
| Pop | *Kapow!* | Kapow! | fala, com retícula CMYK | Kapow!: "Uma mordida. Missão cumprida." |
| Infantil | *As Aventuras de Pipo* | Pipo | pensamento, em nuvem | Nuvem: "Sonhar dá fome." |

A capa noir é em preto e branco, e só a garrafa do molho tem cor.
Fora das revistas ficam os Extras (batatas e refrigerantes, com a Batata dos 4 Molhos), a origem da Crunch! contada em requadros, o mapa ilustrado e o rodapé de contracapa.

## Stack

- **React + Vite**, sem bibliotecas de UI ou de animação.
- **CSS puro com variáveis**: um arquivo por componente, ao lado do JSX; tokens, temas e texturas (retícula, papel, hachura) em `src/styles`.
  Cada linha é o mesmo componente com outro tema (`data-tema`).
- **Carrinho** com Context + `useReducer`, salvo no `localStorage` do aparelho.
- **Pedido** por link `https://wa.me/<número>?text=<mensagem>`: nenhum dado vai para servidor.
- **Conteúdo** (lanches, preços e textos) num lugar só: `src/data/menu.js`.
- **Imagens** em WebP, em vários tamanhos (`srcset`), geradas a partir dos JPG originais com [sharp](https://sharp.pixelplumbing.com/).
- **Fontes livres** (SIL OFL) servidas pelo próprio site: Bowlby One, Comic Neue, Old Standard TT e Bangers.
- **Acessibilidade**: HTML semântico, contraste mínimo de 4,5:1, foco visível, carrinho em `<dialog>` e animações desligadas com `prefers-reduced-motion`.
- **Hospedagem** na Vercel.

## Como rodar

Precisa do Node.js 20.19 ou mais recente.

```bash
npm install
npm run dev       # servidor de desenvolvimento em http://localhost:5173
npm run build     # build de produção em dist/
npm run preview   # serve o build localmente
npm run lint
```

Para configurar, copie `.env.example` para `.env.local` e preencha:

| Variável | Para quê |
| --- | --- |
| `VITE_WHATSAPP` | Número que recebe os pedidos, só dígitos, com DDI e DDD. Vazio: modo demonstração. |
| `VITE_SITE_URL` | Endereço público do site (ex.: `https://meu-site.vercel.app`). Entra no canonical, no Open Graph e no `sitemap.xml`. |

### Imagens

Os JPG originais ficam em `public/` como fonte, e o build os tira do deploy.
Depois de trocar uma imagem, gere os arquivos de novo:

```bash
npm run webp           # hero e capas em WebP, nos tamanhos do srcset
npm run logo:recorte   # logo oficial com fundo transparente
npm run favicon        # PNGs do ícone, a partir do favicon.svg
npm run og             # imagem da prévia do link (1200×630, JPEG)
```

## Modo demonstração

Sem `VITE_WHATSAPP`, o site funciona em modo demonstração, e é assim que ele está publicado.
O pedido inteiro funciona (itens, observações, retirada ou entrega, pagamento), mas, em vez de abrir o WhatsApp, "Pedir pelo WhatsApp" mostra a mensagem como ela chegaria: um balão de conversa com os negritos e itálicos aplicados.
O botão "Copiar mensagem" copia o texto cru, com a marcação do WhatsApp (`*negrito*`, `_itálico_`).

---

Desenvolvido com auxílio do [Claude Code](https://claude.com/claude-code).
