import { useState } from 'react'
import { useEntrada } from '../components/useEntrada.js'
import { marca, textos } from '../data/menu.js'
import './Hero.css'

// Primeiro quadro da revista: a ilustração já traz a moldura de papel.
// Logo, slogan (recordatório) e CTA ficam por cima, na área escura do céu.
// A troca de imagem usa a MESMA consulta de mídia que o CSS (Hero.css): `mobile.media` no menu.js.
// É o LCP: sem lazy, prioridade alta e preload no HTML (vite.config.js).
// Logo no hero: 60cqi no retrato estreito; senão 25cqi do quadro (até 90rem).
const TAMANHO_DO_LOGO = `${textos.hero.imagens.mobile.media} calc(60vw - 1rem), (min-width: 93rem) 22.5rem, 25vw`

export default function Hero() {
  const { hero } = textos
  const { desktop, mobile } = hero.imagens
  // O neon só pisca com o logo já carregado (senão piscaria no vazio em rede lenta).
  const [logoCarregado, setLogoCarregado] = useState(false)
  const refLogo = useEntrada({ ativa: logoCarregado })

  return (
    <section className="hero textura-hachura" aria-labelledby="hero-titulo" data-tema="noir">
      <div className="hero__quadro">
        <picture>
          <source
            media={mobile.media}
            srcSet={mobile.srcset}
            sizes={mobile.sizes}
            width={mobile.largura}
            height={mobile.altura}
          />
          <img
            className="hero__imagem"
            src={desktop.src}
            srcSet={desktop.srcset}
            sizes={desktop.sizes}
            width={desktop.largura}
            height={desktop.altura}
            alt={hero.imagemAlt}
            fetchPriority="high"
            decoding="async"
          />
        </picture>

        <div className="hero__texto">
          <h1 ref={refLogo} id="hero-titulo" className="hero__logo">
            <img
              src={marca.logo.src}
              srcSet={marca.logo.srcset}
              sizes={TAMANHO_DO_LOGO}
              width={marca.logo.largura}
              height={marca.logo.altura}
              alt={marca.nome}
              onLoad={() => setLogoCarregado(true)}
            />
          </h1>
          <p className="hero__slogan">{marca.slogan}</p>
          <a className="botao hero__cta" href="#colecao">
            {hero.cta}
          </a>
        </div>
      </div>
    </section>
  )
}
