import { useEffect, useId, useRef, useState } from 'react'
import { marca, textos } from '../data/menu.js'
import './Header.css'

// Contador fixo em 0 até o Degrau 5 (CartContext).
export default function Header({ itensNoCarrinho = 0 }) {
  const { navegacao, carrinho } = textos
  const idLista = useId()
  const [menuAberto, setMenuAberto] = useState(false)
  const refCabecalho = useRef(null)
  const logoDoHeroVisivel = useLogoDoHeroVisivel(refCabecalho)

  // Esc fecha o menu do celular.
  useEffect(() => {
    if (!menuAberto) return
    const aoTeclar = (evento) => {
      if (evento.key === 'Escape') setMenuAberto(false)
    }
    document.addEventListener('keydown', aoTeclar)
    return () => document.removeEventListener('keydown', aoTeclar)
  }, [menuAberto])

  return (
    <header ref={refCabecalho} className="cabecalho" data-tema="noir">
      <a
        href="#topo"
        className="cabecalho__logo"
        data-escondido={logoDoHeroVisivel}
        tabIndex={logoDoHeroVisivel ? -1 : undefined}
      >
        <img src={marca.logo.src} width={marca.logo.largura} height={marca.logo.altura} alt={marca.nome} />
      </a>

      <nav className="cabecalho__nav" aria-label={navegacao.rotulo} data-aberto={menuAberto}>
        <button
          type="button"
          className="cabecalho__menu"
          aria-expanded={menuAberto}
          aria-controls={idLista}
          onClick={() => setMenuAberto((aberto) => !aberto)}
        >
          <span className="cabecalho__menu-icone" aria-hidden="true" />
          {navegacao.menu}
        </button>
        <ul id={idLista} className="cabecalho__lista">
          {navegacao.links.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={() => setMenuAberto(false)}>
                {link.texto}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <button type="button" className="botao cabecalho__carrinho">
        {carrinho.botao}
        <span className="cabecalho__contador" aria-hidden="true">
          {itensNoCarrinho}
        </span>
        <span className="sr-only"> ({carrinho.itens(itensNoCarrinho)})</span>
      </button>
    </header>
  )
}

// Enquanto o logo grande do hero estiver na tela, o do cabeçalho fica escondido
// (dois logos juntos competem). Sem hero ou sem IntersectionObserver, mostra sempre.
function useLogoDoHeroVisivel(refCabecalho) {
  const [visivel, setVisivel] = useState(false)

  useEffect(() => {
    const alvo = document.getElementById('hero-titulo')
    if (!alvo || !('IntersectionObserver' in window)) return
    const observador = new IntersectionObserver(([entrada]) => setVisivel(entrada.isIntersecting), {
      // Conta como fora da tela o que está atrás do cabeçalho fixo.
      rootMargin: `-${refCabecalho.current?.offsetHeight ?? 0}px 0px 0px 0px`,
    })
    observador.observe(alvo)
    return () => observador.disconnect()
  }, [refCabecalho])

  return visivel
}
