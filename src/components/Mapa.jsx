import Impressao from './Impressao.jsx'
import { textos } from '../data/menu.js'
import './Mapa.css'

// Mapa ilustrado e fictício: os quarteirões são caixas (tampo + lateral de nanquim)
// levemente giradas. O X é nanquim sobre estouro branco, o ponto de maior contraste;
// vermelho e mostarda ficam para o que é clicável.

// [x, y, largura, altura, cor]
const QUARTEIROES = [
  [-80, -70, 200, 150, 'var(--infantil-1)'],
  [172, -70, 210, 150, 'var(--noir-2)'],
  [434, -70, 160, 150, 'var(--infantil-1)'],
  [-80, 138, 200, 130, 'var(--noir-2)'],
  [434, 138, 160, 130, 'var(--noir-2)'],
  [-80, 326, 200, 130, 'var(--infantil-1)'],
  [172, 326, 210, 130, 'var(--infantil-1)'],
  [434, 326, 160, 130, 'var(--infantil-1)'],
]

const ARVORES = [[20, 20], [62, 46], [92, 14], [470, 24], [214, 358], [262, 352], [320, 360], [40, 362], [474, 356]]

// Estouro de 14 pontas em volta da origem.
const ESTOURO = Array.from({ length: 28 }, (_, i) => {
  const raio = i % 2 ? 31 : 46
  const a = (i * Math.PI) / 14
  return `${(raio * Math.cos(a)).toFixed(1)},${(raio * Math.sin(a)).toFixed(1)}`
}).join(' ')

export default function Mapa() {
  const { mapa } = textos.ondeEstamos

  return (
    <div className="mapa" role="img" aria-label={mapa.alt}>
      <svg viewBox="0 0 480 380">
        <g transform="rotate(-6 240 190)" className="mapa__traco">
          {QUARTEIROES.map(([x, y, largura, altura, cor]) => (
            <g key={`${x} ${y}`}>
              <rect x={x} y={y + 10} width={largura} height={altura} fill="var(--nanquim)" />
              <rect x={x} y={y} width={largura} height={altura} fill={cor} />
            </g>
          ))}

          {/* Quarteirão da Crunch!, dividido em lotes; o da esquina é o 7 */}
          <rect x="172" y="148" width="210" height="130" fill="var(--nanquim)" />
          <rect x="172" y="138" width="210" height="130" fill="var(--infantil-2)" />
          <path d="M172 200H382M244 138V268M314 138V268" fill="none" />

          {ARVORES.map(([x, y]) => (
            <circle key={`${x} ${y}`} cx={x} cy={y} r="13" fill="var(--infantil-2)" />
          ))}

          {/* Faixa de pedestres na esquina */}
          <path className="mapa__faixa" d="M128 160H166M128 174H166M128 188H166" />
        </g>
      </svg>

      <Impressao />

      {/* Nomes e marcador: camada acima da textura */}
      <svg className="mapa__letreiro" viewBox="0 0 480 380">
        <g transform="rotate(-6 240 190)">
          <text className="mapa__rua" x="290" y="310" textAnchor="middle">
            {mapa.rua}
          </text>
          <text className="mapa__rua mapa__rua--menor" textAnchor="middle" transform="translate(408 132) rotate(90)" dy="0.35em">
            {mapa.travessa}
          </text>
        </g>

        {/* X na esquina de baixo, entre a rua e a travessa */}
        <g transform="translate(350 227)">
          <polygon className="mapa__traco" points={ESTOURO} fill="var(--branco)" />
          <path className="mapa__x" d="M-15-16Q2-2 16 15M15-17Q0 0-16 16" />
        </g>
        <g transform="translate(246 150)">
          <path
            className="mapa__traco"
            d="M-66-26H66V20H50L84 46 24 20H-66Z"
            fill="var(--branco)"
          />
          <text className="mapa__marcador" textAnchor="middle" y="7">
            {mapa.marcador}
          </text>
        </g>
      </svg>
    </div>
  )
}
