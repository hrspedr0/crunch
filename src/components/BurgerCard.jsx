import { formatarPreco, textos } from '../data/menu.js'

// "Adicionar" ainda não faz nada: o carrinho chega no Degrau 5.
export default function BurgerCard({ item }) {
  return (
    <article className="burger-card">
      <h4 className="burger-card__nome">{item.nome}</h4>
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
