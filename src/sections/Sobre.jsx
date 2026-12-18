import CenaOrigem from '../components/CenaOrigem.jsx'
import Impressao from '../components/Impressao.jsx'
import { textos } from '../data/menu.js'
import './Sobre.css'

// Uma página de HQ: 4 requadros na folha de papel, com a sarjeta entre eles.
export default function Sobre() {
  const { sobre } = textos

  return (
    <section id="sobre" className="secao sobre textura-hachura" data-tema="noir" aria-labelledby="sobre-titulo">
      <div className="secao__conteudo">
        <h2 id="sobre-titulo">{sobre.titulo}</h2>
        <ol className="pagina-hq" role="list">
          {sobre.requadros.map((requadro) => (
            <li key={requadro.cena} className="pagina-hq__item">
              <figure className="requadro">
                <figcaption className="recordatorio">{requadro.legenda}</figcaption>
                <CenaOrigem cena={requadro.cena} som={requadro.som} alt={requadro.alt} />
                <Impressao />
              </figure>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
