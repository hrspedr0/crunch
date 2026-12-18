import { useState } from 'react'
import { formatarPreco, textos } from '../data/menu.js'
import Estouro from './Estouro.jsx'
import { movimentoReduzido } from './useEntrada.js'

// Rodízio único para todos os cards: dois cliques seguidos nunca repetem a palavra.
let vez = 0
const proximoEstouro = () => {
  const { onomatopeias } = textos
  const palavra = onomatopeias[vez % onomatopeias.length]
  vez += 1
  return { vez, palavra }
}

// Card de apresentação: quem usa decide o que "Adicionar" faz (`aoAdicionar(item)`).
// Linha e Extras ligam ao carrinho; o styleguide passa nada.
// `selo`: texto curto de destaque (ex.: Batata dos 4 Molhos nos Extras).
export default function BurgerCard({ item, selo, aoAdicionar }) {
  const [estouro, setEstouro] = useState(null)

  const aoClicar = () => {
    aoAdicionar?.(item)
    if (!movimentoReduzido()) setEstouro(proximoEstouro())
  }

  return (
    <article className={selo ? 'burger-card burger-card--destaque' : 'burger-card'}>
      <h4 className="burger-card__nome">{item.nome}</h4>
      {selo && <p className="burger-card__selo">{selo}</p>}
      <p className="burger-card__descricao">{item.descricao}</p>
      <div className="burger-card__rodape">
        <p className="preco">
          <data value={(item.preco / 100).toFixed(2)}>{formatarPreco(item.preco)}</data>
        </p>
        <div className="burger-card__acao">
          <button
            type="button"
            className="botao"
            aria-label={textos.adicionarRotulo(item.nome)}
            onClick={aoClicar}
          >
            {textos.adicionar}
          </button>
          {estouro && (
            <Estouro key={estouro.vez} palavra={estouro.palavra} aoTerminar={() => setEstouro(null)} />
          )}
        </div>
      </div>
    </article>
  )
}
