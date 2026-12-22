// WebP do site a partir dos JPG originais (que ficam em public/ só como fonte: o build os tira do deploy).
// Cada imagem sai nas larguras em que é exibida (1x e 2x), para o srcset escolher.
// Mudou uma largura? Atualize largura/altura e srcset no menu.js (o script imprime as medidas).
// Uso: npm run webp
import sharp from 'sharp'

const IMAGENS = [
  // Hero (LCP): até 90rem de largura no desktop; no celular, a largura da tela.
  { fonte: 'public/hero/hero-desktop.jpg', larguras: [1280, 1920, 2576], qualidade: 62 },
  { fonte: 'public/hero/hero-mobile.jpg', larguras: [720, 1080, 1449], qualidade: 62 },
  // Capas: só a revista, sem o fundo da foto em volta. Na banca do celular ~140 px (288 = 2x);
  // na Linha até 20rem no celular (576 ≈ 1,75x) e 24rem no desktop (768 = 2x).
  {
    fonte: 'public/capas/capa-noir-prova-n7-pb.jpg',
    recorte: { left: 108, top: 120, width: 1528, height: 2127 },
    larguras: [288, 576, 768],
  },
  {
    fonte: 'public/capas/capa-punk-ruiva-pimenta.jpg',
    recorte: { left: 16, top: 20, width: 1600, height: 2436 },
    larguras: [288, 576, 768],
  },
  {
    fonte: 'public/capas/capa-pop-kapow.jpg',
    recorte: { left: 186, top: 124, width: 1380, height: 2109 },
    larguras: [288, 576, 768],
  },
  {
    fonte: 'public/capas/capa-infantil-pipo.jpg',
    recorte: { left: 207, top: 214, width: 1314, height: 1968 },
    larguras: [288, 576, 768],
  },
]

for (const { fonte, recorte, larguras, qualidade = 72 } of IMAGENS) {
  const base = fonte.replace(/\.jpg$/, '')
  for (const largura of larguras) {
    let imagem = sharp(fonte)
    if (recorte) imagem = imagem.extract(recorte)
    const saida = `${base}-${largura}.webp`
    const info = await imagem.resize({ width: largura }).webp({ quality: qualidade, effort: 6 }).toFile(saida)
    console.log(saida, `${info.width}x${info.height}`, `${Math.round(info.size / 1024)} KB`)
  }
}
