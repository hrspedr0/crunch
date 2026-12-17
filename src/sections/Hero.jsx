import { marca, textos } from '../data/menu.js'
import './Hero.css'

// Primeiro quadro da revista: a ilustração já traz a moldura de papel.
// Logo, slogan (recordatório) e CTA ficam por cima, na área escura do céu.
// A troca de imagem usa a MESMA consulta de mídia que o CSS (Hero.css).
const RETRATO_ESTREITO = '(max-width: 47.99rem) and (orientation: portrait)'

export default function Hero() {
  const { hero } = textos
  const { desktop, mobile } = hero.imagens

  return (
    <section className="hero textura-hachura" aria-labelledby="hero-titulo" data-tema="noir">
      <div className="hero__quadro">
        <picture>
          <source media={RETRATO_ESTREITO} srcSet={mobile.src} width={mobile.largura} height={mobile.altura} />
          <img
            className="hero__imagem"
            src={desktop.src}
            width={desktop.largura}
            height={desktop.altura}
            alt={hero.imagemAlt}
            fetchPriority="high"
            decoding="async"
          />
        </picture>

        <div className="hero__texto">
          <h1 id="hero-titulo" className="hero__logo">
            <img src={marca.logo.src} width={marca.logo.largura} height={marca.logo.altura} alt={marca.nome} />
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
