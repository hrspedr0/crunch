// PÁGINA TEMPORÁRIA (Degrau 2): vitrine do sistema de design para aprovação.
// Abrir em /styleguide.html com `npm run dev`. Não entra no build. Apagar depois de aprovado.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { linhas, extras } from './data/menu.js'
import Balao from './components/Balao.jsx'
import Selo from './components/Selo.jsx'
import BurgerCard from './components/BurgerCard.jsx'
import './styles/sistema.css'
import './Styleguide.css'

const TESTE = 'Ação, pão, coração, hambúrguer'

const cores = [
  ['ketchup', '#D62828', 'clicável · texto branco 5,0:1'],
  ['mostarda', '#F2B705', 'clicável · texto nanquim 10,1:1'],
  ['nanquim', '#141414', 'texto · traço'],
  ['creme', '#F4EAD5', 'papel · nanquim 15,4:1'],
  ['noir-1', '#0F1E2E', 'creme 14,1:1'],
  ['noir-2', '#1F4E5F', 'creme 7,6:1'],
  ['punk-1', '#FF2E88', 'nanquim 5,3:1'],
  ['punk-2', '#8A8A8A', 'nanquim 5,3:1'],
  ['pop-1', '#00AEEF', 'nanquim 7,3:1'],
  ['pop-2', '#E6007E', 'só decorativo'],
  ['infantil-1', '#7EC8E3', 'nanquim 9,9:1'],
  ['infantil-2', '#8FD9A8', 'nanquim 11,1:1'],
]

const fontes = [
  ['Títulos — Bowlby One (º da Old Standard TT)', 'var(--fonte-titulo)', 'sg-amostra--titulo'],
  ['Balões — Comic Neue 700, caixa-alta', 'var(--fonte-balao)', 'sg-amostra--balao'],
  ['Texto corrido — Old Standard TT', 'var(--fonte-texto)', 'sg-amostra--texto'],
  ['Onomatopeias — Bangers', 'var(--fonte-onomatopeia)', 'sg-amostra--onomatopeia'],
]

const texturas = [
  ['Papel', 'textura-papel', 'marca'],
  ['Retícula', 'textura-reticula', 'marca'],
  ['Hachura (noir)', 'textura-hachura', 'noir'],
  ['Fotocópia (punk)', 'textura-xerox', 'punk'],
  ['Borda rasgada (punk)', 'sg-rasgada-fundo', 'punk', 'borda-rasgada sg-rasgada'],
  ['Retícula CMYK (pop)', 'textura-cmyk', 'pop'],
]

const texturaDoTema = {
  noir: 'textura-hachura',
  punk: 'textura-xerox',
  pop: 'textura-cmyk',
  infantil: 'textura-reticula sg-reticula-nuvem',
}

export default function Styleguide() {
  return (
    <div className="sg" data-tema="marca">
      <header className="sg-topo textura-papel">
        <p className="sg-etiqueta">Degrau 2 · página temporária</p>
        <h1>Styleguide Crunch!</h1>
      </header>

      <main className="sg-conteudo">
        <section aria-labelledby="sg-cores">
          <h2 id="sg-cores">Cores</h2>
          <ul className="sg-cores">
            {cores.map(([nome, hex, nota]) => (
              <li key={nome}>
                <span className="sg-cor" style={{ backgroundColor: hex }} aria-hidden="true" />
                <strong>{nome}</strong> <code>{hex}</code>
                <br />
                <small>{nota}</small>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="sg-tipo">
          <h2 id="sg-tipo">Tipografia e acentos</h2>
          <div className="sg-grade sg-grade--larga">
            {fontes.map(([rotulo, familia, classe]) => (
              <figure key={rotulo} className="sg-amostra">
                <figcaption>{rotulo}</figcaption>
                <p className={classe} style={{ fontFamily: familia }}>
                  {TESTE}
                  {classe === 'sg-amostra--titulo' && ` · ${linhas[0].titulo}`}
                </p>
                {classe === 'sg-amostra--texto' && (
                  <p style={{ fontFamily: familia }}>
                    {linhas[0].personagem.descricao} <em>{linhas[0].molho.frase}</em>{' '}
                    <strong>{linhas[0].molho.nome}</strong>
                  </p>
                )}
              </figure>
            ))}
          </div>
          <div className="sg-escala">
            <h1>H1 · {TESTE}</h1>
            <h2>H2 · {TESTE}</h2>
            <h3>H3 · {TESTE}</h3>
            <h4>H4 · {TESTE}</h4>
            <p className="onomatopeia sg-onomatopeia">CRUNCH! KAPOW!</p>
          </div>
        </section>

        <section aria-labelledby="sg-acoes">
          <h2 id="sg-acoes">Clicáveis e foco</h2>
          <p>Use Tab para ver o foco. Ketchup e mostarda só aparecem em coisas clicáveis.</p>
          <div className="sg-linha">
            <button type="button" className="botao">
              Adicionar
            </button>
            <button type="button" className="botao">
              Pedir pelo WhatsApp
            </button>
            <p className="preco">R$ 42,00</p>
          </div>
        </section>

        <section aria-labelledby="sg-texturas">
          <h2 id="sg-texturas">Texturas (nunca atrás de texto pequeno)</h2>
          <ul className="sg-grade">
            {texturas.map(([rotulo, classe, tema, interno]) => (
              <li key={rotulo} className="sg-textura-item">
                <div className={`sg-textura ${classe}`} data-tema={tema} aria-hidden="true">
                  {interno && <div className={interno} />}
                </div>
                <span>{rotulo}</span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="sg-baloes">
          <h2 id="sg-baloes">Balões</h2>
          <ul className="sg-grade">
            {linhas.map((linha) => (
              <li key={linha.id} className="sg-balao-item">
                <Balao tipo={linha.balao}>{linha.molho.frase}</Balao>
                <span>
                  {linha.balao} ({linha.estilo})
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="sg-temas">
          <h2 id="sg-temas">Os 4 temas, lado a lado</h2>
          <div className="sg-temas">
            {linhas.map((linha) => (
              <article key={linha.id} className="sg-tema" data-tema={linha.id}>
                <div className={`sg-tema__faixa ${texturaDoTema[linha.id]}`} aria-hidden="true" />
                <div className="sg-tema__corpo">
                  <p className="sg-etiqueta">Linha {linha.estilo}</p>
                  <h3 className="fora-de-registro sg-tema__titulo">{linha.titulo}</h3>
                  <Balao tipo={linha.balao}>{linha.molho.frase}</Balao>
                  <p>
                    <strong>{linha.personagem.nome}.</strong> {linha.personagem.descricao}
                  </p>
                  <BurgerCard item={linha.lanches[0]} />
                  <Selo />
                </div>
              </article>
            ))}
            <article className="sg-tema" data-tema="marca">
              <div className="sg-tema__faixa textura-reticula" aria-hidden="true" />
              <div className="sg-tema__corpo textura-papel">
                <p className="sg-etiqueta">Marca (Extras)</p>
                <h3 className="sg-tema__titulo">{extras[0].titulo}</h3>
                <BurgerCard item={extras[0].itens[2]} />
                <Selo />
              </div>
            </article>
          </div>
        </section>
      </main>
    </div>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Styleguide />
  </StrictMode>,
)
