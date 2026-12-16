import { extras, textos } from '../data/menu.js'
import BurgerCard from '../components/BurgerCard.jsx'

export default function Extras() {
  return (
    <section id="extras" aria-labelledby="extras-titulo">
      <h2 id="extras-titulo">{textos.extras.titulo}</h2>
      <p>{textos.extras.intro}</p>
      {extras.map((grupo) => (
        <div key={grupo.id}>
          <h3>{grupo.titulo}</h3>
          <ul>
            {grupo.itens.map((item) => (
              <li key={item.id}>
                <BurgerCard item={item} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  )
}
