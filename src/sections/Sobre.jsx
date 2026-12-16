import { textos } from '../data/menu.js'

export default function Sobre() {
  const { sobre } = textos

  return (
    <section id="sobre" aria-labelledby="sobre-titulo">
      <h2 id="sobre-titulo">{sobre.titulo}</h2>
      <ol>
        {sobre.requadros.map((requadro) => (
          <li key={requadro}>
            <p>{requadro}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
