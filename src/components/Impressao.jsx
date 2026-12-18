// Acabamento impresso (retícula + grão de papel, em styles/textures.css) por cima de uma
// ilustração. O pai precisa de position: relative e isolation: isolate.
export default function Impressao() {
  return (
    <>
      <span className="textura-reticulada" aria-hidden="true" />
      <span className="textura-impressa" aria-hidden="true" />
    </>
  )
}
