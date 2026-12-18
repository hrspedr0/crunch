import { local, textos } from '../data/menu.js'
import './CodigoBarras.css'

// Código de barras de contracapa: decorativo, não codifica nada (nenhum leitor o
// reconhece). No lugar dos números vem o horário. As larguras saem do texto, então
// são sempre as mesmas.
const ALTURA = 64

function desenharBarras(texto) {
  let x = 0
  const barras = []
  const por = (barra, vao) => {
    barras.push({ x, largura: barra })
    x += barra + vao
  }
  por(1, 1)
  por(1, 2)
  for (const letra of texto) {
    const n = letra.codePointAt(0)
    por(1 + (n % 3), 1 + ((n >> 2) % 2))
    por(1 + ((n >> 1) % 2), 1 + ((n >> 3) % 3))
  }
  por(1, 1)
  por(1, 0)
  return { barras, largura: x }
}

const { barras, largura } = desenharBarras(local.horarioCurto)
const descricao = `${textos.rodape.horarioRotulo}: ${local.horarios.map((h) => `${h.dias}, ${h.horas}`).join('; ')}.`

export default function CodigoBarras() {
  return (
    <div className="codigo" role="img" aria-label={descricao}>
      <svg viewBox={`0 0 ${largura} ${ALTURA}`} preserveAspectRatio="none" shapeRendering="crispEdges">
        {barras.map((barra) => (
          <rect key={barra.x} x={barra.x} width={barra.largura} height={ALTURA} />
        ))}
      </svg>
      <span className="codigo__texto">{local.horarioCurto}</span>
    </div>
  )
}
