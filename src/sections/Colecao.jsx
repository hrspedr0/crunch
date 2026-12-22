import { linhas, textos } from '../data/menu.js'
import Capa from '../components/Capa.jsx'
import { useEntrada } from '../components/useEntrada.js'
import './Colecao.css'

// Banca de revistas: cada capa leva à sua linha.
// Todas as capas com a mesma altura: a da capa proporcionalmente mais larga ocupando
// a coluna inteira (em cqi do item). As outras ficam um pouco mais estreitas.
const proporcaoDaCapa = ({ capa }) => capa.largura / capa.altura
const proporcaoMaxima = Math.max(...linhas.map(proporcaoDaCapa))
const ALTURA_DAS_CAPAS = `${(100 / proporcaoMaxima).toFixed(2)}cqi`
// Largura de cada capa na banca: 2 por prateleira no celular, 4 a partir de 48rem.
const TAMANHO_NA_BANCA = '(min-width: 80rem) 16rem, (min-width: 48rem) calc(25vw - 3rem), calc(50vw - 2.75rem)'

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
              <Capa capa={linha.capa} sizes={TAMANHO_NA_BANCA} className="banca__capa" />
              <span className="banca__etiqueta">{colecao.linhaDe(linha.estilo)}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
