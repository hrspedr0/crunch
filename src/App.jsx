import { linhas, textos } from './data/menu.js'
import Header from './components/Header.jsx'
import Hero from './sections/Hero.jsx'
import Colecao from './sections/Colecao.jsx'
import Linha from './sections/Linha.jsx'
import Extras from './sections/Extras.jsx'
import Sobre from './sections/Sobre.jsx'
import OndeEstamos from './sections/OndeEstamos.jsx'
import Footer from './sections/Footer.jsx'

export default function App() {
  return (
    <>
      <a className="pular" href="#conteudo">
        {textos.pularParaConteudo}
      </a>
      <div id="topo" className="topo">
        <Header />
      </div>
      <main id="conteudo">
        <Hero />
        <Colecao />
        <div id="linhas">
          {linhas.map((linha) => (
            <Linha key={linha.id} linha={linha} />
          ))}
        </div>
        <Extras />
        <Sobre />
        <OndeEstamos />
      </main>
      <Footer />
    </>
  )
}
