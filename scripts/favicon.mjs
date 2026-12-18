// PNGs do ícone, a partir de public/favicon.svg (a fonte da verdade: edite o SVG e rode de novo).
// Uso: npm run favicon
import { readFile } from 'node:fs/promises'
import sharp from 'sharp'

const NOITE = '#0f1e2e'
const svg = await readFile('public/favicon.svg')
// O viewBox tem 64 px: a densidade faz o SVG ser desenhado já no tamanho final, sem ampliar pixels.
const desenhar = (lado) => sharp(svg, { density: (72 * lado) / 64 }).resize(lado, lado)

await desenhar(32).png().toFile('public/favicon-32.png')

// iOS: 180 px, sem transparência (viraria preto) e com folga, porque o sistema arredonda os cantos.
await sharp({ create: { width: 180, height: 180, channels: 3, background: NOITE } })
  .composite([{ input: await desenhar(156).png().toBuffer(), gravity: 'centre' }])
  .png()
  .toFile('public/apple-touch-icon.png')

console.log('public/favicon.svg -> favicon-32.png, apple-touch-icon.png')
