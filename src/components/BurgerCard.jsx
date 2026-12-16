import { formatarPreco, textos } from '../data/menu.js'

// "Adicionar" ainda não faz nada: o carrinho chega no Degrau 5.
export default function BurgerCard({ item }) {
  return (
    <article>
      <h4>{item.nome}</h4>
      <p>{item.descricao}</p>
      <p>
        <data value={(item.preco / 100).toFixed(2)}>{formatarPreco(item.preco)}</data>
      </p>
      <button type="button" aria-label={textos.adicionarRotulo(item.nome)}>
        {textos.adicionar}
      </button>
    </article>
  )
}
