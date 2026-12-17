import { formatarPreco, textos } from '../data/menu.js'

// "Adicionar" ainda não faz nada: o carrinho chega no Degrau 5.
// `selo`: texto curto de destaque (ex.: Batata dos 4 Molhos nos Extras).
export default function BurgerCard({ item, selo }) {
  return (
    <article className={selo ? 'burger-card burger-card--destaque' : 'burger-card'}>
      <h4 className="burger-card__nome">{item.nome}</h4>
      {selo && <p className="burger-card__selo">{selo}</p>}
      <p className="burger-card__descricao">{item.descricao}</p>
      <div className="burger-card__rodape">
        <p className="preco">
          <data value={(item.preco / 100).toFixed(2)}>{formatarPreco(item.preco)}</data>
        </p>
        <button type="button" className="botao" aria-label={textos.adicionarRotulo(item.nome)}>
          {textos.adicionar}
        </button>
      </div>
    </article>
  )
}
