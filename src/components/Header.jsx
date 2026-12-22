import { useEffect, useId, useRef, useState } from 'react'
import { catalogo, ID_GAVETA, useCarrinho } from '../context/carrinho.js'
import { marca, textos } from '../data/menu.js'
import './Header.css'

export default function Header() {
  const { navegacao, carrinho } = textos
  const { totalItens, ultimaAdicao, aberto, abrir } = useCarrinho()
  // Aviso para leitor de tela ao adicionar (o contador visual é aria-hidden).
  // Inclui o total, para repetir o aviso quando o mesmo item é adicionado de novo.
  const nomeAdicionado = ultimaAdicao && catalogo.get(ultimaAdicao.id)?.nome
  const aviso = nomeAdicionado
    ? `${carrinho.adicionado(nomeAdicionado)} ${carrinho.botao}: ${carrinho.itens(totalItens)}.`
    : ''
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
        <img
          src={marca.logo.src}
          srcSet={marca.logo.srcset}
          sizes="(min-width: 48rem) 5.25rem, 3.5rem"
          width={marca.logo.largura}
          height={marca.logo.altura}
          alt={marca.nome}
        />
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

      <button
        type="button"
        className="botao cabecalho__carrinho"
        aria-haspopup="dialog"
        aria-expanded={aberto}
        aria-controls={ID_GAVETA}
        onClick={abrir}
      >
        {carrinho.botao}
        {/* A `key` remonta o contador a cada adição: a animação de destaque roda de novo.
            Sem adição nesta visita (carrinho vindo do localStorage), não há destaque. */}
        <span
          key={ultimaAdicao?.vez ?? 0}
          className="cabecalho__contador"
          data-destaque={ultimaAdicao ? 'true' : undefined}
          aria-hidden="true"
        >
          {totalItens}
        </span>
        <span className="sr-only"> ({carrinho.itens(totalItens)})</span>
      </button>
      <p className="sr-only" role="status">
        {aviso}
      </p>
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
