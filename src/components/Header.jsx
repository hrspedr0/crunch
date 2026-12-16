import { marca, textos } from '../data/menu.js'

// Contador fixo em 0 até o Degrau 5 (CartContext).
export default function Header({ itensNoCarrinho = 0 }) {
  const { navegacao, carrinho } = textos

  return (
    <header>
      <a href="#topo">{marca.nome}</a>
      <nav aria-label={navegacao.rotulo}>
        <ul>
          {navegacao.links.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.texto}</a>
            </li>
          ))}
        </ul>
      </nav>
      <button type="button">
        {carrinho.botao} ({carrinho.itens(itensNoCarrinho)})
      </button>
    </header>
  )
}
