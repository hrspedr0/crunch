import CodigoBarras from '../components/CodigoBarras.jsx'
import Privacidade from '../components/Privacidade.jsx'
import Selo from '../components/Selo.jsx'
import { marca } from '../data/menu.js'
import './Footer.css'

// Contracapa da revista: logo, selo, código de barras e a letra miúda.
export default function Footer() {
  return (
    <footer className="rodape" data-tema="noir">
      <div className="rodape__conteudo">
        <img
          className="rodape__logo"
          src={marca.logo.src}
          srcSet={marca.logo.srcset}
          sizes="11rem"
          width={marca.logo.largura}
          height={marca.logo.altura}
          alt={marca.nome}
          loading="lazy"
        />
        <Selo tamanho={176} />
        <CodigoBarras />
        <div className="rodape__legal">
          <p>{marca.aviso}</p>
          <Privacidade />
        </div>
      </div>
    </footer>
  )
}
