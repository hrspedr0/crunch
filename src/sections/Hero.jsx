import { marca, textos } from '../data/menu.js'

export default function Hero() {
  return (
    <section aria-labelledby="hero-titulo">
      <h1 id="hero-titulo">{marca.nome}</h1>
      <p>{marca.slogan}</p>
      <p>
        <a href="#colecao">{textos.hero.cta}</a>
      </p>
    </section>
  )
}
