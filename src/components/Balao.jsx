import { useEntrada } from './useEntrada.js'

// Balão de HQ. Tipos: 'fala' (pop), 'sussurro' (noir), 'grito' (punk), 'pensamento' (infantil).
// Só textos curtos. O texto aparece em caixa-alta via CSS; leitores de tela leem normal.
// Estoura a partir da cauda quando entra na tela (Balao.css).
// .balao__forma desenha o contorno dos tipos que não são caixas simples.

// Nuvem: 11 lóbulos em volta de uma elipse, esticada para o tamanho do balão.
// O traço não estica (vector-effect), então a espessura fica igual em qualquer tamanho.
const NUVEM = 'M 284.0,56.1 A 21.1,21.1 0 0 1 254.7,75.4 A 43.5,43.5 0 0 1 182.5,82.7 A 45.6,45.6 0 0 1 106.5,85.4 A 38.6,38.6 0 0 1 43.3,73.1 A 17.2,17.2 0 0 1 22.0,53.9 A 12.4,12.4 0 0 1 21.0,33.2 A 37.1,37.1 0 0 1 81.4,19.9 A 43.5,43.5 0 0 1 153.8,15.0 A 46.5,46.5 0 0 1 231.2,18.6 A 25.1,25.1 0 0 1 268.9,36.7 A 14.8,14.8 0 0 1 284.0,56.1 Z'

export default function Balao({ tipo = 'fala', as: Tag = 'p', children }) {
  const ref = useEntrada({ limiar: 0.5 })

  return (
    <Tag ref={ref} className={`balao balao--${tipo}`}>
      <span className="balao__forma" aria-hidden="true">
        {tipo === 'pensamento' && (
          <svg viewBox="0 0 300 100" preserveAspectRatio="none" focusable="false">
            <path d={NUVEM} vectorEffect="non-scaling-stroke" />
          </svg>
        )}
      </span>
      <span className="balao__texto">{children}</span>
    </Tag>
  )
}
