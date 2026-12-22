import { textos } from '../data/menu.js'
import Balao from '../components/Balao.jsx'
import BurgerCard from '../components/BurgerCard.jsx'
import Capa from '../components/Capa.jsx'
import { useCarrinho } from '../context/carrinho.js'
import './Linha.css'

// Seção reutilizável: as 4 linhas usam o mesmo componente. A identidade vem do tema
// (data-tema → temas.css), do balão da linha e da textura atrás da capa.
// Abre como a página de uma revista: capa à esquerda; título, personagem e molho à direita.
// Textura só no palco da capa: nunca atrás de texto pequeno.
const TEXTURA_DO_PALCO = {
  noir: 'textura-hachura',
  punk: 'textura-xerox',
  pop: 'textura-cmyk',
  infantil: 'textura-reticula',
}

// Largura da capa (Linha.css): 20rem, ou 24rem na página dupla; menos em tela estreita.
const TAMANHO_NA_LINHA = '(min-width: 56rem) 24rem, (min-width: 25.5rem) 20rem, calc(100vw - 5.5rem)'

// Moldura extra da capa (utilitários de textures.css).
const MOLDURA_DA_CAPA = {
  punk: 'borda-rasgada',
}

export default function Linha({ linha }) {
  const idBase = `linha-${linha.id}`
  const { colecao, linha: rotulos } = textos
  // O nome só aparece quando não repete o título da revista (Ruiva Pimenta, Kapow!).
  const mostrarNome = linha.personagem.nome !== linha.titulo
  const { adicionar } = useCarrinho()

  return (
    <section
      id={idBase}
      className={`secao linha linha--${linha.id}`}
      data-tema={linha.id}
      aria-labelledby={`${idBase}-titulo`}
    >
      <div className="secao__conteudo">
        <div className="linha__abertura">
          <header className="linha__cabeca">
            <p className="linha__rotulo">{colecao.linhaDe(linha.estilo)}</p>
            <h2 id={`${idBase}-titulo`} className="linha__titulo fora-de-registro">
              {linha.titulo}
            </h2>
          </header>

          <div className={`linha__palco ${TEXTURA_DO_PALCO[linha.id] ?? ''}`.trim()}>
            <Capa capa={linha.capa} sizes={TAMANHO_NA_LINHA} className={`linha__capa ${MOLDURA_DA_CAPA[linha.id] ?? ''}`.trim()} />
          </div>

          <div className="linha__historia">
            <aside className="linha__personagem" aria-label={rotulos.personagem}>
              <p className="linha__personagem-papel">{linha.personagem.papel}</p>
              {mostrarNome && (
                <p className="linha__personagem-nome">
                  <strong>{linha.personagem.nome}</strong>
                </p>
              )}
              <p>{linha.personagem.descricao}</p>
            </aside>

            <div className="linha__molho">
              <h3>{rotulos.molho}</h3>
              <Balao tipo={linha.balao}>
                <span className="linha__molho-nome">{linha.molho.nome}</span> {linha.molho.frase}
              </Balao>
              <p className="linha__molho-descricao">{linha.molho.descricao}</p>
            </div>
          </div>
        </div>

        <div className="linha__cardapio">
          <h3>{rotulos.lanches}</h3>
          {linha.brinde && <p className="linha__brinde">{linha.brinde}</p>}
          <ul className="grade-cards" role="list">
            {linha.lanches.map((lanche) => (
              <li key={lanche.id}>
                <BurgerCard item={lanche} aoAdicionar={(item) => adicionar(item.id)} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
