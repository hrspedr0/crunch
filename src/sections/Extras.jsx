import { extras, textos } from '../data/menu.js'
import BurgerCard from '../components/BurgerCard.jsx'
import { useCarrinho } from '../context/carrinho.js'
import './Extras.css'

// Visual neutro da marca (tema 'marca': creme e nanquim), entre as revistas e o Sobre.
// O item com `destaque` (Batata dos 4 Molhos) abre o grupo e ocupa a linha inteira da grade.
// Reordenado aqui, não por CSS `order`, para a ordem do Tab seguir a da tela.
const destaquePrimeiro = (itens) => [...itens.filter((i) => i.destaque), ...itens.filter((i) => !i.destaque)]
export default function Extras() {
  const { adicionar } = useCarrinho()
  return (
    <section id="extras" className="secao extras" data-tema="marca" aria-labelledby="extras-titulo">
      <div className="secao__conteudo">
        <header className="extras__cabeca">
          <h2 id="extras-titulo">{textos.extras.titulo}</h2>
          <p>{textos.extras.intro}</p>
        </header>

        <div className="extras__grupos">
          {extras.map((grupo) => (
            <div key={grupo.id} className="extras__grupo">
              <h3>{grupo.titulo}</h3>
              <ul className="grade-cards extras__grade" role="list">
                {destaquePrimeiro(grupo.itens).map((item) => (
                  <li key={item.id} className={item.destaque ? 'extras__destaque' : undefined}>
                    <BurgerCard
                      item={item}
                      selo={item.destaque ? textos.extras.destaque : undefined}
                      aoAdicionar={(escolhido) => adicionar(escolhido.id)}
                    />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
