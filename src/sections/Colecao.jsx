import { linhas, textos } from '../data/menu.js'
import './Colecao.css'

// Banca de revistas: cada capa leva à sua linha. A foto de cada capa tem fundo em volta
// da revista; `capa.recorte` (menu.js) mostra só a revista, sem gerar outro arquivo.
const recorteDe = ({ largura, altura, recorte }) => recorte ?? { x: 0, y: 0, largura, altura }

// Todas as capas com a mesma altura: a da capa proporcionalmente mais larga ocupando
// a coluna inteira (em cqi do item). As outras ficam um pouco mais estreitas.
const proporcaoMaxima = Math.max(...linhas.map((l) => recorteDe(l.capa).largura / recorteDe(l.capa).altura))
const ALTURA_DAS_CAPAS = `${(100 / proporcaoMaxima).toFixed(2)}cqi`

function estiloDoRecorte(capa) {
  const { largura } = capa
  const r = recorteDe(capa)
  return {
    '--capa-proporcao': `${r.largura} / ${r.altura}`,
    '--capa-largura': `${(largura / r.largura) * 100}%`,
    '--capa-x': `${(-r.x / r.largura) * 100}%`,
    '--capa-y': `${(-r.y / r.altura) * 100}%`,
  }
}

export default function Colecao() {
  const { colecao } = textos

  return (
    <section id="colecao" className="colecao textura-papel" aria-labelledby="colecao-titulo">
      <div className="colecao__cabeca">
        <h2 id="colecao-titulo">{colecao.titulo}</h2>
        <p>{colecao.intro}</p>
      </div>

      <ul className="banca" style={{ '--banca-altura-capa': ALTURA_DAS_CAPAS }}>
        {linhas.map((linha) => (
          <li key={linha.id} className="banca__item">
            <a className="banca__link" href={`#linha-${linha.id}`}>
              <span className="banca__capa" style={estiloDoRecorte(linha.capa)}>
                <img
                  src={linha.capa.src}
                  width={linha.capa.largura}
                  height={linha.capa.altura}
                  alt={linha.capa.alt}
                  loading="lazy"
                  decoding="async"
                />
              </span>
              <span className="banca__etiqueta">{colecao.linhaDe(linha.estilo)}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
