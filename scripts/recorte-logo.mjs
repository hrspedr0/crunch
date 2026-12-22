// Recorte provisório do logo oficial (fundo creme -> transparente) até o SVG vetorizado.
// Só o creme ligado às bordas vira transparente (flood fill); na borda da tinta o alfa
// é suave e a cor é "desmisturada" do creme, para não sobrar halo claro no fundo escuro.
// Larguras do srcset: cabeçalho (84 px → 240), rodapé e hero no celular (~180-230 px → 480)
// e hero no desktop (até 360 px → 720).
// Uso: npm run logo:recorte  (ou: node scripts/recorte-logo.mjs <entrada> <saida.webp>; sai saida-240.webp etc.)
import sharp from 'sharp'

const LARGURAS = [240, 480, 720]

const [
  ,
  ,
  entrada = 'public/logos/logo-oficial.jpg',
  saida = 'public/logos/logo-oficial-recorte.webp',
] = process.argv

{
  const { data, info } = await sharp(entrada).removeAlpha().raw().toBuffer({ resolveWithObject: true })
  const W = info.width, H = info.height
  const N = W * H
  // Cor do fundo: média dos cantos.
  const bg = [0, 0, 0]
  for (const [x, y] of [[4, 4], [W - 5, 4], [4, H - 5], [W - 5, H - 5]])
    for (let k = 0; k < 3; k++) bg[k] += data[(y * W + x) * 3 + k] / 4
  const dist = (i) =>
    Math.hypot(data[i * 3] - bg[0], data[i * 3 + 1] - bg[1], data[i * 3 + 2] - bg[2])

  const DUR = 28 // até aqui é fundo com certeza
  const MOLE = 90 // a partir daqui é tinta com certeza
  // Flood fill a partir das bordas, só por pixels claramente de fundo.
  const fundo = new Uint8Array(N)
  const fila = new Int32Array(N)
  let ini = 0, fim = 0
  const push = (i) => { if (!fundo[i] && dist(i) < DUR) { fundo[i] = 1; fila[fim++] = i } }
  for (let x = 0; x < W; x++) { push(x); push((H - 1) * W + x) }
  for (let y = 0; y < H; y++) { push(y * W); push(y * W + W - 1) }
  while (ini < fim) {
    const i = fila[ini++], x = i % W
    if (x > 0) push(i - 1)
    if (x < W - 1) push(i + 1)
    if (i >= W) push(i - W)
    if (i < N - W) push(i + W)
  }

  const out = Buffer.alloc(N * 4)
  for (let i = 0; i < N; i++) {
    let a = 1
    if (fundo[i]) a = 0
    else {
      // Pixel de borda (vizinho do fundo): alfa pela distância, cor "desmisturada" do creme.
      const x = i % W
      const vizinho = (x > 0 && fundo[i - 1]) || (x < W - 1 && fundo[i + 1]) ||
        (i >= W && fundo[i - W]) || (i < N - W && fundo[i + W])
      if (vizinho) a = Math.min(1, Math.max(0, (dist(i) - DUR) / (MOLE - DUR)))
    }
    for (let k = 0; k < 3; k++) {
      const c = data[i * 3 + k]
      out[i * 4 + k] = a > 0 && a < 1 ? Math.max(0, Math.min(255, (c - (1 - a) * bg[k]) / a)) : c
    }
    out[i * 4 + 3] = Math.round(a * 255)
  }

  const recortado = await sharp(out, { raw: { width: W, height: H, channels: 4 } })
    .trim({ threshold: 0 })
    .png()
    .toBuffer()
  for (const largura of LARGURAS) {
    const arquivo = saida.replace(/\.webp$/, `-${largura}.webp`)
    const info2 = await sharp(recortado)
      .resize({ width: largura })
      .webp({ quality: 86, alphaQuality: 90, effort: 6 })
      .toFile(arquivo)
    console.log(entrada, '->', arquivo, `${info2.width}x${info2.height}`, `${Math.round(info2.size / 1024)} KB`)
  }
}
