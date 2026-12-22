# Plano — Crunch!

## Escopo
- **Objetivo:** site de portfólio de uma hamburgueria fictícia com identidade de HQ, que demonstre direção de arte, sistema de temas e um fluxo de pedido funcional.
- **Público:** quem avalia o portfólio (clientes em potencial) e, na ficção, jovens e famílias que pedem delivery.
- **Métrica de sucesso:** visitante entende o conceito em até 5 s, navega pelas 4 linhas e consegue montar e enviar um pedido pelo WhatsApp sem ajuda.
- **Fora desta versão:** pagamento online, login, painel administrativo, cálculo de frete, várias páginas, Edição Especial (combo crossover), opção vegetariana.

## Mapa da página (single page)
1. **Header fixo** — logo oficial (reduzido), navegação (Coleção, Cardápio, Sobre, Onde estamos), botão do carrinho com contador.
2. **Hero noir** — rua à noite, logo/placa de neon como única luz quente, slogan "Toda mordida tem som.", CTA "Ver a coleção".
3. **A Coleção** — as 4 capas lado a lado como numa banca de revistas; clicar leva à linha.
4. **Linha Noir — Prova Nº 7** — capa, Detetive Fumaça, molho secreto, lanches com "Adicionar".
5. **Linha Punk — Grito** — capa, Ruiva Pimenta, molho, lanches.
6. **Linha Pop — Kapow!** — capa, herói, molho, lanches.
7. **Linha Infantil — Nuvem** — capa, Pipo, molho, lanches.
   (Cada linha troca paleta, balão e textura ao entrar na tela: "trocar de revista".)
8. **Extras** — batatas (incluindo a "Batata dos 4 Molhos") e refrigerantes, com "Adicionar", em visual neutro da marca.
9. ~~**Edição Especial** — combo crossover com os 4 personagens.~~ Fora desta versão.
10. **Sobre** — "A origem secreta" da Crunch! contada em requadros de HQ.
11. **Onde estamos** — endereço, horários, botão de pedido, mapa ilustrado.
12. **Footer** — selo "Aprovado pela Autoridade do Sabor", código de barras com horário, aviso de projeto fictício, política de privacidade.
- **Carrinho (gaveta lateral)** — itens, quantidade, observação por item, nome, retirada/entrega, endereço; botão "Pedir pelo WhatsApp" gera a mensagem formatada.

## Conteúdo
| Conteúdo | Quem fornece | Prazo | Status |
| --- | --- | --- | --- |
| Logo oficial + 4 variações em SVG/PNG transparente | Pedro (vetorizar) | — | Parcial — recorte provisório com fundo transparente só do oficial (`npm run logo:recorte` → `logos/logo-oficial-recorte-{240,480,720}.webp`, usado no cabeçalho, no hero e no rodapé); as 4 variações ficam só nos JPG originais (não usadas no site); falta vetorizar |
| Ícone reduzido (explosão com "C" mordido) | Claude (desenho) → Pedro aprova | — | Pronto (aprovado; `public/favicon.svg`) |
| 4 capas finais (textos e selo corrigidos) em WebP | Pedro | — | Pronto — pop, infantil e punk com o selo próprio "Aprovado pela Autoridade do Sabor" no lugar do selo de terceiros, e a pop com "Combate o crime com sabor!" no lugar do texto em inglês. WebP pelo `npm run webp`, recortados na revista e em 288/576/768 px (noir em P&B; recortes em `scripts/webp.mjs`, conferidos nas capas novas) |
| Imagem do hero (cena noir com neon) | Pedro (prompt já existe) | — | Pronto — `public/hero` (desktop 16:9 em 1280/1920/2576 px e mobile 9:16 em 720/1080/1449 px), WebP pelo `npm run webp` |
| Cardápio: 3 lanches por linha + batatas e refrigerantes, preços fictícios | Pedro + Claude | — | Pronto (`src/data/menu.js`) |
| Textos: slogan, narrações, "Sobre", descrições dos molhos, textos alternativos (hero e capas) | Claude (rascunho) → Pedro aprova | — | Pronto (aprovados em `menu.js`) |
| Endereço, horários e WhatsApp fictícios | Pedro | — | Pronto — rua, bairro, cidade e horários em `menu.js`; cidade: Goiânia — GO. Número do WhatsApp vai em `VITE_WHATSAPP` no `.env.local` (modelo em `.env.example`); sem ele o site fica em modo demonstração (é assim que está publicado) |
| Fotos/ilustrações dos lanches | Pedro (IA) | — | Pendente |

## Degraus
| # | Degrau | O que entra | Pronto quando | Status |
| --- | --- | --- | --- | --- |
| 1 | Esqueleto | Vite + React, git init, pastas, seções com HTML semântico e texto real, `menu.js` | Página inteira legível sem CSS; hierarquia h1–h3 faz sentido | Feito (h4 nos itens do cardápio, aprovado) |
| 2 | Sistema de design | tokens.css, fontes, texturas (papel, retícula), componentes Balao, Selo, BurgerCard | Peças isoladas com cada um dos 4 temas; contraste ok | Feito (styleguide temporário removido no Degrau 9) |
| 3 | Hero + Coleção + Header | Layout mobile-first das seções do topo | Sem rolagem horizontal em 360 px; ok no desktop | Feito (aprovado; capas com a mesma altura na banca; testado em 360, 390, 768, 1280, 1920 e celular deitado) |
| 4 | As 4 linhas | Seção Linha reutilizável com tema por props; troca de tema ao rolar | As 4 linhas com identidade distinta, mesmo componente | Feito (aprovado; Linha com tema por `data-tema`, capa + personagem + molho no balão da linha + grade de lanches 1→3 colunas; Extras no tema da marca com a Batata dos 4 Molhos em destaque; troca de tema só pela cor de fundo de cada seção, animação no Degrau 7; quadro do personagem com o papel como rótulo e o nome só quando difere do título; testado em 360, 768, 1024, 1280 e 1920 sem rolagem horizontal) |
| 5 | Carrinho → WhatsApp | Context, gaveta, quantidade, observações, persistência, mensagem | Pedido de teste chega formatado no WhatsApp; carrinho sobrevive a recarregar | Feito (aprovado; Context + useReducer em `src/context`, persistido no localStorage só com ids/quantidades/observações/dados do cliente, preços sempre do `menu.js`; gaveta em `<dialog>` modal: foco preso, Esc e clique fora fecham, foco volta ao botão; nome obrigatório, endereço só na entrega; número em `VITE_WHATSAPP` no `.env.local`, sem ele modo demonstração com a mensagem num quadro e botão Copiar; contador do cabeçalho com pulo curto ao adicionar (lampejo de cor com reduced-motion); testado em navegador headless a 360 e 1280 px: fluxo completo, recarregar, link wa.me decodificado e foco; pedido real recebido formatado no WhatsApp do Pedro. Pagamento obrigatório: Pix, cartão ou dinheiro com troco opcional; depois de pedir, "Pedido enviado? Começar novo pedido"; "Esvaziar carrinho" com confirmação; "R$" sempre com espaço não separável) |
| 6 | Sobre, Onde estamos, Footer | Requadros, mapa, selo, política de privacidade | Todas as seções completas | Feito (aprovado; Sobre: página de HQ com 4 requadros em SVG, `CenaOrigem.jsx`, 1 coluna no celular e 2 alternadas no desktop; Onde estamos: mapa ilustrado fictício em SVG, `Mapa.jsx`, e botão que abre o carrinho; Footer: logo, selo, código de barras decorativo com o horário, aviso de projeto fictício e política de privacidade em `<dialog>`, com "Apagar meus dados deste aparelho" (confirmação e aviso; remove a chave do localStorage); retícula e grão de papel nos requadros e no mapa, `Impressao.jsx`, sempre abaixo dos textos; sem redes sociais; testado em navegador headless a 360, 768, 1024, 1280 e 1920 px sem rolagem horizontal). |
| 7 | Animações e interações | Onomatopeias no "Adicionar", entrada das capas, neon do hero | Fluido no celular; desligado com reduced-motion | Feito (aprovado; hook `src/components/useEntrada.js` com IntersectionObserver, uma vez só, para neon, capas, balões e requadros; capas esperam a própria imagem; `Estouro.jsx` no "Adicionar" com as palavras em `menu.js`; sem bibliotecas, só transform e opacity; com reduced-motion ficam só, por decisão do Pedro, o lampejo de cor do contador e as transições de cor e sombra dos botões; testado em navegador headless a 360 e 1280 px e com reduced-motion, e pelo Pedro no Mac e no celular) |
| 8 | SEO e metadados | Title, description, Open Graph com capa, favicon (ícone C) | Prévia do link certa no WhatsApp | Feito (aprovado; textos em `seo` no `menu.js`; tags, `robots.txt` e `sitemap.xml` gerados no build pelo `vite.config.js`, com o endereço em `VITE_SITE_URL`; favicon em SVG + PNG de 32 e 180 px, `npm run favicon`; prévia `public/og.jpg` 1200×630, `npm run og`; testado com URL, sem URL e com URL inválida. A prévia no WhatsApp só dá para conferir depois do deploy) |
| 9 | Revisão e corte | Imagens otimizadas (prioridade: hero, que é o LCP), navegadores, remoção do supérfluo (inclusive o styleguide temporário: `styleguide.html`, `src/Styleguide.jsx`, `src/Styleguide.css`) | Lighthouse > 90 no celular | Feito (aprovado; imagens: `npm run webp` virou `scripts/webp.mjs`, hero em 3 larguras com `srcset`/`sizes`, `fetchpriority` alto, sem lazy e com preload no HTML gerado pelo `vite.config.js` a partir do `menu.js` (uma versão só por tela, conferido); capas recortadas na revista em 3 larguras e logo em 3 larguras, com `sizes` de cada uso; WebP sem uso apagados (logos das 4 linhas, logo oficial sem recorte, capa noir colorida); JPG originais continuam em `public/` como fonte, mas o build os apaga do `dist` (deploy de ~14 MB para ~4 MB); styleguide removido; modo demonstração com prévia em balão de WhatsApp, negrito e itálico aplicados, e o texto cru só no "Copiar mensagem" (sem a API de cópia, aparece num campo selecionado); README.md novo. Lighthouse celular no build local: Performance 94, Acessibilidade 100, Boas práticas 100, SEO 100, Agentic Browsing 100 (o preview do Vite dá 50 porque responde `/llms.txt` com o HTML; na Vercel, com 404, os dois testes não se aplicam). Antes, no site publicado: Performance 79, LCP 5,7 s; agora LCP 3,1 s. Conferir no site publicado depois do deploy) |

## Deploy
- Hospedagem: Vercel ([crunch-orcin.vercel.app](https://crunch-orcin.vercel.app)); cada push na `main` faz deploy.
- Modo: demonstração (sem `VITE_WHATSAPP` na hospedagem). `VITE_SITE_URL` configurada na Vercel.
- Domínio: subdomínio gratuito da hospedagem (portfólio).
- Analytics: opcional.
- LGPD: dados do pedido não são armazenados nem enviados a servidor; só vão na mensagem do WhatsApp. Registrar isso na política de privacidade.

## Pendências
- Capa punk: manter fundo amarelo ou regerar puxando para rosa/cinza?

### Resolvidas
- Licenças de webfont (Eagle, Tim Sale, Century Expanded, Fink Gothic): sem licença. Alternativas livres (OFL) em `public/fontes`, registradas no CLAUDE.md (Bowlby One escolhida para títulos; Anton descartada).
- Nome do herói pop: Kapow! (mesmo nome do molho).
- Edição Especial (combo crossover): fora desta versão.
- Opção vegetariana: fora desta versão.
- Hospedagem: Vercel.
- Número do WhatsApp: o site publicado fica em modo demonstração.
- `VITE_SITE_URL`: já configurada na Vercel.
- JPG originais no deploy e imagens em resolução cheia: resolvido no Degrau 9 (o build tira os JPG do `dist`; WebP nos tamanhos exibidos, hero com `srcset` e preload).
