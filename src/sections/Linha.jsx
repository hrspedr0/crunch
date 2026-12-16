import { textos } from '../data/menu.js'
import BurgerCard from '../components/BurgerCard.jsx'

// Seção reutilizável: as 4 linhas usam o mesmo componente; o tema entra no Degrau 4.
export default function Linha({ linha }) {
  const idBase = `linha-${linha.id}`
  const { colecao, linha: rotulos } = textos

  return (
    <section id={idBase} aria-labelledby={`${idBase}-titulo`}>
      <p>{colecao.linhaDe(linha.estilo)}</p>
      <h2 id={`${idBase}-titulo`}>{linha.titulo}</h2>

      <aside aria-label={rotulos.personagem}>
        <p>
          <strong>{linha.personagem.nome}</strong>
        </p>
        <p>{linha.personagem.descricao}</p>
      </aside>

      <h3>
        {rotulos.molho}: {linha.molho.nome}
      </h3>
      <p>{linha.molho.descricao}</p>
      <blockquote>
        <p>{linha.molho.frase}</p>
      </blockquote>

      <h3>{rotulos.lanches}</h3>
      {linha.brinde && <p>{linha.brinde}</p>}
      <ul>
        {linha.lanches.map((lanche) => (
          <li key={lanche.id}>
            <BurgerCard item={lanche} />
          </li>
        ))}
      </ul>
    </section>
  )
}
