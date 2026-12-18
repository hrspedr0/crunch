import './Estouro.css'

// Onomatopeia em balão de explosão, por cima do botão que a disparou. Decorativa: o aviso
// para leitor de tela é o do cabeçalho. O pai precisa de position: relative, e troca a
// `key` para repetir.
const EXPLOSAO =
  '105.8,4.1 119.4,25.4 143.7,19.1 146.1,35.7 179.7,34.4 162.3,52.6 180.5,61.9 164.2,72.5 187.6,90.0 151.4,90.6 153.3,108.2 126.8,102.8 116.5,122.0 96.1,106.4 75.5,115.1 66.3,100.5 32.1,108.2 44.1,86.5 20.3,80.8 34.8,67.5 9.3,54.5 40.5,48.0 32.0,31.2 59.7,32.4 63.3,13.3 88.2,24.2'

export default function Estouro({ palavra, aoTerminar }) {
  return (
    <span className="estouro" aria-hidden="true" onAnimationEnd={aoTerminar}>
      <svg className="estouro__forma" viewBox="0 0 200 130" focusable="false">
        <polygon className="estouro__sombra" points={EXPLOSAO} transform="translate(6 6)" />
        <polygon className="estouro__balao" points={EXPLOSAO} />
      </svg>
      <span className="estouro__palavra onomatopeia">{palavra}</span>
    </span>
  )
}
