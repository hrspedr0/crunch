import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { defineConfig } from 'vite'

// "https://site.com/" -> "https://site.com". Vazio -> null. Errado -> o build para.
function lerEndereco(valor) {
  const texto = valor?.trim()
  if (!texto) return null
  const url = URL.canParse(texto) ? new URL(texto) : null
  if (!url || !/^https?:$/.test(url.protocol) || url.pathname !== '/' || url.search || url.hash)
    throw new Error(`VITE_SITE_URL inválida: "${texto}". Use só o domínio, como https://meu-site.vercel.app`)
  return url.origin
}

// Metadados no HTML (quem monta a prévia do link não executa JavaScript), robots.txt e sitemap.xml.
// Os textos vêm do menu.js; as tags que exigem URL completa só saem com VITE_SITE_URL.
function metadados() {
  let site
  let menu

  return {
    name: 'crunch-metadados',
    async configResolved(config) {
      site = lerEndereco(config.env.VITE_SITE_URL)
      // Caminho calculado: com import estático, cada edição no menu.js reiniciaria o servidor.
      menu = await import(pathToFileURL(resolve(config.root, 'src/data/menu.js')).href)
      if (config.command === 'build' && !site)
        config.logger.warn(
          'VITE_SITE_URL vazia: build sem canonical, og:url, og:image e sitemap.xml (a prévia do link fica sem imagem).',
        )
    },
    transformIndexHtml(html, { path }) {
      if (path !== '/index.html') return html
      const { marca, seo } = menu
      const meta = (attrs) => ({ tag: 'meta', attrs, injectTo: 'head' })
      const og = (property, content) => meta({ property, content: String(content) })
      const tags = [
        { tag: 'title', children: seo.titulo, injectTo: 'head' },
        meta({ name: 'description', content: seo.descricao }),
        og('og:type', 'website'),
        og('og:locale', 'pt_BR'),
        og('og:site_name', marca.nome),
        og('og:title', seo.titulo),
        og('og:description', seo.descricao),
        meta({ name: 'twitter:card', content: 'summary_large_image' }),
        meta({ name: 'twitter:title', content: seo.titulo }),
        meta({ name: 'twitter:description', content: seo.descricao }),
      ]
      if (site) {
        const { src, largura, altura, alt } = seo.imagem
        tags.push(
          { tag: 'link', attrs: { rel: 'canonical', href: `${site}/` }, injectTo: 'head' },
          og('og:url', `${site}/`),
          og('og:image', site + src),
          og('og:image:type', 'image/jpeg'),
          og('og:image:width', largura),
          og('og:image:height', altura),
          og('og:image:alt', alt),
          meta({ name: 'twitter:image', content: site + src }),
          meta({ name: 'twitter:image:alt', content: alt }),
        )
      }
      return tags
    },
    generateBundle() {
      const emitir = (fileName, source) => this.emitFile({ type: 'asset', fileName, source })
      emitir('robots.txt', `User-agent: *\nAllow: /\n${site ? `\nSitemap: ${site}/sitemap.xml\n` : ''}`)
      if (site)
        emitir(
          'sitemap.xml',
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${site}/</loc>\n  </url>\n</urlset>\n`,
        )
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), metadados()],
})
