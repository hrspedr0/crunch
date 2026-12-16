import { marca } from '../data/menu.js'

// Selo, código de barras, redes e política de privacidade entram no Degrau 6.
export default function Footer() {
  return (
    <footer>
      <p>{marca.selo}</p>
      <p>
        <small>{marca.aviso}</small>
      </p>
    </footer>
  )
}
