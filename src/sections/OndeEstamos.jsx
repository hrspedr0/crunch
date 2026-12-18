import { linkWhatsApp, numeroWhatsApp } from '../context/carrinho.js'
import { local, textos } from '../data/menu.js'

// Mapa entra no Degrau 6.
export default function OndeEstamos() {
  const { ondeEstamos } = textos
  const { whatsapp } = local

  return (
    <section id="onde-estamos" aria-labelledby="onde-estamos-titulo">
      <h2 id="onde-estamos-titulo">{ondeEstamos.titulo}</h2>

      <h3>{ondeEstamos.enderecoTitulo}</h3>
      <address>
        {local.endereco.map((linha, i) => (
          <span key={linha}>
            {i > 0 && <br />}
            {linha}
          </span>
        ))}
      </address>

      <h3>{ondeEstamos.horariosTitulo}</h3>
      <dl>
        {local.horarios.map((h) => (
          <div key={h.dias}>
            <dt>{h.dias}</dt>
            <dd>{h.horas}</dd>
          </div>
        ))}
      </dl>

      <h3>{ondeEstamos.contatoTitulo}</h3>
      <p>
        {numeroWhatsApp ? <a href={linkWhatsApp()}>{whatsapp.texto}</a> : whatsapp.semNumero}
      </p>
    </section>
  )
}
