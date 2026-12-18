import Mapa from '../components/Mapa.jsx'
import { ID_GAVETA, useCarrinho } from '../context/carrinho.js'
import { local, textos } from '../data/menu.js'
import './OndeEstamos.css'

// O botão abre o carrinho: é lá que o pedido vira mensagem do WhatsApp
// (ou aparece na tela, no modo demonstração).
export default function OndeEstamos() {
  const { ondeEstamos } = textos
  const { aberto, abrir } = useCarrinho()

  return (
    <section id="onde-estamos" className="secao onde" data-tema="marca" aria-labelledby="onde-estamos-titulo">
      <div className="secao__conteudo onde__grade">
        <div className="onde__dados">
          <h2 id="onde-estamos-titulo">{ondeEstamos.titulo}</h2>

          <div className="onde__bloco">
            <h3>{ondeEstamos.enderecoTitulo}</h3>
            <address>
              {local.endereco.map((linha) => (
                <span key={linha}>{linha}</span>
              ))}
            </address>
          </div>

          <div className="onde__bloco">
            <h3>{ondeEstamos.horariosTitulo}</h3>
            <dl className="onde__horarios">
              {local.horarios.map((h) => (
                <div key={h.dias}>
                  <dt>{h.dias}</dt>
                  <dd>{h.horas}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="onde__bloco">
            <h3>{ondeEstamos.pedidosTitulo}</h3>
            <p>{ondeEstamos.pedidosTexto}</p>
            <button
              type="button"
              className="botao onde__pedir"
              aria-haspopup="dialog"
              aria-expanded={aberto}
              aria-controls={ID_GAVETA}
              onClick={abrir}
            >
              {ondeEstamos.pedir}
            </button>
          </div>
        </div>

        <figure className="onde__mapa">
          <Mapa />
          <figcaption>{ondeEstamos.mapa.legenda}</figcaption>
        </figure>
      </div>
    </section>
  )
}
