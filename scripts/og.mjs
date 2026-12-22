// Imagem da prévia do link (Open Graph, 1200x630): cena do hero + logo + slogan do menu.js.
// Sai em JPEG, e não WebP: nem todo aplicativo que monta prévias aceita WebP.
// Uso: npm run og
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import wawoff2 from 'wawoff2'
import { marca, seo } from '../src/data/menu.js'

// Precisa valer antes de o sharp carregar: no macOS, sem isto, ele ignora o `fontfile`.
process.env.PANGOCAIRO_BACKEND = 'fontconfig'
const { default: sharp } = await import('sharp')

const { largura: L, altura: A, src } = seo.imagem
const SAIDA = `public${src}`
const LIMITE_KB = 300 // acima disso o WhatsApp pode não mostrar a prévia
const MARGEM = 48
const NANQUIM = '#141414'
const CREME = '#f4ead5'

// Recorte da cena: sem a moldura de papel e mais perto da vitrine, para o hambúrguer aparecer.
const cena = await sharp('public/hero/hero-desktop.jpg') // o original, sem a perda do WebP
  .extract({ left: 330, top: 190, width: 2000, height: 1050 })
  .resize(L, A)
  .toBuffer()

// Escurece o lado do logo e acende o halo de neon atrás dele, como no hero.
const luz = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${L}" height="${A}">
  <defs>
    <linearGradient id="noite"><stop offset="0" stop-color="#0f1e2e" stop-opacity=".92"/><stop offset=".36" stop-color="#0f1e2e" stop-opacity=".72"/><stop offset=".58" stop-color="#0f1e2e" stop-opacity="0"/></linearGradient>
    <radialGradient id="halo"><stop offset="0" stop-color="#f2b705" stop-opacity=".5"/><stop offset="1" stop-color="#f2b705" stop-opacity="0"/></radialGradient>
  </defs>
  <path fill="url(#noite)" d="M0 0h${L}v${A}H0z"/>
  <ellipse cx="300" cy="235" rx="370" ry="290" fill="url(#halo)"/>
</svg>`)

const logo = await sharp(`public${marca.logo.src}`).resize({ width: 520 }).toBuffer({ resolveWithObject: true })

// O sharp não lê woff2: a fonte do site vira um TTF temporário só para desenhar o slogan.
const pasta = await mkdtemp(join(tmpdir(), 'crunch-og-'))
let slogan
try {
  const fontfile = join(pasta, 'comic-neue-700.ttf')
  await writeFile(fontfile, await wawoff2.decompress(await readFile('public/fontes/comic-neue-700.woff2')))
  slogan = await sharp({
    text: {
      text: `<span foreground="${NANQUIM}">${marca.slogan.toLocaleUpperCase('pt-BR')}</span>`,
      font: 'Comic Neue Bold 37',
      fontfile,
      rgba: true,
    },
  })
    .png()
    .toBuffer({ resolveWithObject: true })
} finally {
  await rm(pasta, { recursive: true, force: true })
}

// Recordatório: caixa creme, traço e sombra dura de nanquim.
const caixa = { largura: slogan.info.width + 44, altura: slogan.info.height + 32 }
const topoLogo = 48
const topoCaixa = topoLogo + logo.info.height + 36
const recordatorio = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${caixa.largura + 8}" height="${caixa.altura + 8}">
  <path fill="${NANQUIM}" d="M8 8h${caixa.largura}v${caixa.altura}H8z"/>
  <rect x="2" y="2" width="${caixa.largura - 4}" height="${caixa.altura - 4}" fill="${CREME}" stroke="${NANQUIM}" stroke-width="4"/>
</svg>`)

const info = await sharp(cena)
  .composite([
    { input: luz },
    { input: logo.data, left: MARGEM, top: topoLogo },
    { input: recordatorio, left: MARGEM, top: topoCaixa },
    { input: slogan.data, left: MARGEM + 22, top: topoCaixa + 16 },
  ])
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(SAIDA)

const kb = Math.round(info.size / 1024)
console.log(SAIDA, `${info.width}x${info.height}`, `${kb} KB`)
if (kb > LIMITE_KB) {
  console.error(`Passou de ${LIMITE_KB} KB: baixe a qualidade do JPEG.`)
  process.exitCode = 1
}
