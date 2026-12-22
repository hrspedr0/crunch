import './Capa.css'

// Capa de revista (o arquivo já vem só com a revista: `npm run webp`). Quem usa define
// o tamanho (altura OU largura) pela classe e o `sizes` do srcset; a proporção vem da imagem.
// Abaixo da dobra por padrão (todas as capas estão), então lazy.
export default function Capa({ capa, sizes, className = '' }) {
  return (
    <span
      className={`capa ${className}`.trim()}
      style={{ '--capa-proporcao': `${capa.largura} / ${capa.altura}` }}
    >
      <img
        src={capa.src}
        srcSet={capa.srcset}
        sizes={sizes}
        width={capa.largura}
        height={capa.altura}
        alt={capa.alt}
        loading="lazy"
        decoding="async"
      />
    </span>
  )
}
