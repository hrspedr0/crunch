import { useId } from 'react'
import { marca } from '../data/menu.js'

// Selo de carimbo próprio da marca (não imita selos reais). Texto vem de menu.js.
// Dois arcos para as duas metades lerem da esquerda para a direita: o de cima
// com as letras para fora, o de baixo com as letras para dentro.
export default function Selo({ tamanho = 140 }) {
  const id = `selo-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
  const [cima, baixo] = marca.seloAnel

  return (
    <svg
      className="selo"
      viewBox="0 0 160 160"
      width={tamanho}
      height={tamanho}
      role="img"
      aria-labelledby={`${id}-titulo`}
    >
      <title id={`${id}-titulo`}>{marca.selo}</title>
      <defs>
        {/* Topo: da esquerda para a direita passando por cima (raio 55). */}
        <path id={`${id}-cima`} d="M 25,80 A 55,55 0 0 1 135,80" />
        {/* Base: da esquerda para a direita passando por baixo (raio 64). */}
        <path id={`${id}-baixo`} d="M 16,80 A 64,64 0 0 0 144,80" />
        <filter id={`${id}-tinta`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" />
          <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.2 1.5" />
          <feComposite in="SourceGraphic" operator="in" />
        </filter>
      </defs>
      <g filter={`url(#${id}-tinta)`} fill="currentColor">
        <circle cx="80" cy="80" r="76" fill="none" stroke="currentColor" strokeWidth="4" />
        <circle cx="80" cy="80" r="44" fill="none" stroke="currentColor" strokeWidth="2" />
        <text className="selo__anel" textAnchor="middle">
          <textPath href={`#${id}-cima`} startOffset="50%">
            {cima.toUpperCase()}
          </textPath>
        </text>
        <text className="selo__anel" textAnchor="middle">
          <textPath href={`#${id}-baixo`} startOffset="50%">
            {baixo.toUpperCase()}
          </textPath>
        </text>
        <circle cx="20.5" cy="80" r="3.5" />
        <circle cx="139.5" cy="80" r="3.5" />
        <text className="selo__centro" x="80" y="91" textAnchor="middle">
          {marca.nome.toUpperCase()}
        </text>
      </g>
    </svg>
  )
}
