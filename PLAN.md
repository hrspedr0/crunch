# Plano — Crunch!

## Escopo
- **Objetivo:** site de portfólio de uma hamburgueria fictícia com identidade de HQ, que demonstre direção de arte, sistema de temas e um fluxo de pedido funcional.
- **Público:** quem avalia o portfólio (clientes em potencial) e, na ficção, jovens e famílias que pedem delivery.
- **Métrica de sucesso:** visitante entende o conceito em até 5 s, navega pelas 4 linhas e consegue montar e enviar um pedido pelo WhatsApp sem ajuda.
- **Fora desta versão:** pagamento online, login, painel administrativo, cálculo de frete, várias páginas.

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
9. **Edição Especial** — combo crossover com os 4 personagens (opcional, ver pendências).
10. **Sobre** — "A origem secreta" da Crunch! contada em requadros de HQ.
11. **Onde estamos** — endereço, horários, mapa.
12. **Footer** — selo "Aprovado pela Autoridade do Sabor", código de barras com horário, redes, política de privacidade.
- **Carrinho (gaveta lateral)** — itens, quantidade, observação por item, nome, retirada/entrega, endereço; botão "Pedir pelo WhatsApp" gera a mensagem formatada.

## Conteúdo
| Conteúdo | Quem fornece | Prazo | Status |
| --- | --- | --- | --- |
| Logo oficial + 4 variações em SVG/PNG transparente | Pedro (vetorizar) | — | Parcial — WebP gerados a partir dos JPG (`npm run webp`), ainda sem transparência; falta vetorizar |
| Ícone reduzido (explosão mordida com "C") | Pedro | — | Pendente |
| 4 capas finais (textos e selo corrigidos) em WebP | Pedro | — | Parcial — WebP gerados das capas atuais (`npm run webp`), JPG originais mantidos; confirmar se são as finais |
| Imagem do hero (cena noir com neon) | Pedro (prompt já existe) | — | Pendente |
| Cardápio: 3 lanches por linha + batatas e refrigerantes, preços fictícios | Pedro + Claude | — | Pronto (`src/data/menu.js`) |
| Textos: slogan, narrações, "Sobre", descrições dos molhos | Claude (rascunho) → Pedro aprova | — | Pronto (aprovados em `menu.js`) |
| Endereço, horários e WhatsApp fictícios | Pedro | — | Parcial — rua, bairro e horários em `menu.js`; faltam cidade/UF e número do WhatsApp (só para testes) |
| Fotos/ilustrações dos lanches | Pedro (IA) | — | Pendente |

## Degraus
| # | Degrau | O que entra | Pronto quando | Status |
| --- | --- | --- | --- | --- |
| 1 | Esqueleto | Vite + React, git init, pastas, seções com HTML semântico e texto real, `menu.js` | Página inteira legível sem CSS; hierarquia h1–h3 faz sentido | Feito (h4 nos itens do cardápio, aprovado) |
| 2 | Sistema de design | tokens.css, fontes, texturas (papel, retícula), componentes Balao, Selo, BurgerCard | Peças isoladas com cada um dos 4 temas; contraste ok | Feito (styleguide em `/styleguide.html` fica até o Degrau 9; não entra no build) |
| 3 | Hero + Coleção + Header | Layout mobile-first das seções do topo | Sem rolagem horizontal em 360 px; ok no desktop | Pendente |
| 4 | As 4 linhas | Seção Linha reutilizável com tema por props; troca de tema ao rolar | As 4 linhas com identidade distinta, mesmo componente | Pendente |
| 5 | Carrinho → WhatsApp | Context, gaveta, quantidade, observações, persistência, mensagem | Pedido de teste chega formatado no WhatsApp; carrinho sobrevive a recarregar | Pendente |
| 6 | Sobre, Onde estamos, Footer | Requadros, mapa, selo, política de privacidade | Todas as seções completas | Pendente |
| 7 | Animações e interações | Onomatopeias no "Adicionar", entrada das capas, neon do hero | Fluido no celular; desligado com reduced-motion | Pendente |
| 8 | SEO e metadados | Title, description, Open Graph com capa, favicon (ícone C) | Prévia do link certa no WhatsApp | Pendente |
| 9 | Revisão e corte | Imagens otimizadas, navegadores, remoção do supérfluo (inclusive o styleguide temporário: `styleguide.html`, `src/Styleguide.jsx`, `src/Styleguide.css`) | Lighthouse > 90 no celular | Pendente |

## Deploy
- Hospedagem: Vercel ou Netlify (a escolher).
- Domínio: subdomínio gratuito da hospedagem (portfólio).
- Analytics: opcional.
- LGPD: dados do pedido não são armazenados nem enviados a servidor; só vão na mensagem do WhatsApp. Registrar isso na política de privacidade.

## Pendências
- Licenças de webfont (Eagle, Tim Sale, Century Expanded, Fink Gothic): sem licença. Resolvido: alternativas livres (OFL) em `public/fontes`, registradas no CLAUDE.md (Bowlby One escolhida para títulos; Anton descartada). Styleguide mantido até o Degrau 9 como referência.
- Nome do herói pop: "Kapow!" (mesmo nome do molho) ou "Super Cheddar"?
- Capa punk: manter fundo amarelo ou regerar puxando para rosa/cinza?
- Edição Especial (combo crossover): entra nesta versão?
- Cidade/UF do endereço e número do WhatsApp de testes.
- JPG originais em `public/` vão junto no deploy: mover para fora de `public/` ou apagar no Degrau 9. Capas WebP ainda em resolução cheia (até 1,1 MB): redimensionar no Degrau 9.
- Hospedagem: Vercel ou Netlify.
- Opção vegetariana: fora desta versão, a menos que se decida o contrário.
