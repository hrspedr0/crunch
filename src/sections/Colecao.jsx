import { linhas, textos } from '../data/menu.js'
import Capa from '../components/Capa.jsx'
import { useEntrada } from '../components/useEntrada.js'
import './Colecao.css'

// Banca de revistas: cada capa leva à sua linha.
// Todas as capas com a mesma altura: a da capa proporcionalmente mais larga ocupando
// a coluna inteira (em cqi do item). As outras ficam um pouco mais estreitas.
// (Sem recorte, a capa inteira: as duas têm largura e altura.)
const proporcaoDaCapa = ({ capa }) => (capa.recorte ?? capa).largura / (capa.recorte ?? capa).altura
const proporcaoMaxima = Math.max(...linhas.map(proporcaoDaCapa))
const ALTURA_DAS_CAPAS = `${(100 / proporcaoMaxima).toFixed(2)}cqi`

export default function Colecao() {
  const { colecao } = textos
  const refBanca = useEntrada({ seletor: '.banca__item', intervalo: 130, esperarImagem: true })

  return (
    <section id="colecao" className="colecao textura-papel" aria-labelledby="colecao-titulo">
      <div className="colecao__cabeca">
        <h2 id="colecao-titulo">{colecao.titulo}</h2>
        <p>{colecao.intro}</p>
      </div>

      <ul ref={refBanca} className="banca" style={{ '--banca-altura-capa': ALTURA_DAS_CAPAS }}>
        {linhas.map((linha) => (
          <li key={linha.id} className="banca__item">
            <a className="banca__link" href={`#linha-${linha.id}`}>
              <Capa capa={linha.capa} className="banca__capa" />
              <span className="banca__etiqueta">{colecao.linhaDe(linha.estilo)}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
