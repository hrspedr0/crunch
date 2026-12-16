import { linhas, textos } from '../data/menu.js'

export default function Colecao() {
  const { colecao } = textos

  return (
    <section id="colecao" aria-labelledby="colecao-titulo">
      <h2 id="colecao-titulo">{colecao.titulo}</h2>
      <p>{colecao.intro}</p>
      <ul>
        {linhas.map((linha) => (
          <li key={linha.id}>
            <a href={`#linha-${linha.id}`}>
              {linha.titulo} — {colecao.linhaDe(linha.estilo)}
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
