import './Capa.css'

// Capa de revista. A foto de cada capa tem fundo em volta da revista; `capa.recorte`
// (menu.js) mostra só a revista, sem gerar outro arquivo. Quem usa define o tamanho
// (altura OU largura) pela classe; a proporção vem do recorte.
const recorteDe = ({ largura, altura, recorte }) => recorte ?? { x: 0, y: 0, largura, altura }

function estiloDoRecorte(capa) {
  const r = recorteDe(capa)
  return {
    '--capa-proporcao': `${r.largura} / ${r.altura}`,
    '--capa-largura': `${(capa.largura / r.largura) * 100}%`,
    '--capa-x': `${(-r.x / r.largura) * 100}%`,
    '--capa-y': `${(-r.y / r.altura) * 100}%`,
  }
}

// Abaixo da dobra por padrão (todas as capas estão), então lazy.
export default function Capa({ capa, className = '' }) {
  return (
    <span className={`capa ${className}`.trim()} style={estiloDoRecorte(capa)}>
      <img
        src={capa.src}
        width={capa.largura}
        height={capa.altura}
        alt={capa.alt}
        loading="lazy"
        decoding="async"
      />
    </span>
  )
}
