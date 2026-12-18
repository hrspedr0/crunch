import { useEffect, useId, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { useCarrinho } from '../context/carrinho.js'
import { textos } from '../data/menu.js'
import './Privacidade.css'

// Link do rodapé + política num <dialog> modal: Esc, "Fechar" e clique fora fecham,
// e o navegador devolve o foco ao link.
export default function Privacidade() {
  const t = textos.privacidade
  const idTitulo = useId()
  const refDialogo = useRef(null)
  const [etapa, setEtapa] = useState('inicio') // 'inicio' | 'confirmar' | 'apagado'
  const fechar = () => refDialogo.current.close()

  // Ao abrir, o foco cai no texto (primeiro elemento focável): setas já rolam.
  // Só fecha se o clique COMEÇOU no fundo (selecionar texto e soltar fora não fecha).
  const cliqueComecouFora = useRef(false)
  const aoPressionar = (evento) => {
    cliqueComecouFora.current = evento.target === evento.currentTarget
  }
  const aoClicar = (evento) => {
    if (cliqueComecouFora.current && evento.target === evento.currentTarget) fechar()
  }

  return (
    <>
      <button
        type="button"
        className="privacidade__abrir"
        aria-haspopup="dialog"
        onClick={() => refDialogo.current.showModal()}
      >
        {t.abrir}
      </button>

      <dialog
        ref={refDialogo}
        className="privacidade"
        aria-labelledby={idTitulo}
        onClose={() => setEtapa('inicio')}
        onPointerDown={aoPressionar}
        onClick={aoClicar}
      >
        <div className="privacidade__painel" data-tema="marca">
          <h2 id={idTitulo}>{t.titulo}</h2>
          {/* tabIndex: dá para rolar o texto pelo teclado em todo navegador. */}
          <div className="privacidade__texto" role="group" aria-labelledby={idTitulo} tabIndex={0}>
            <p className="privacidade__resumo">{t.resumo}</p>
            {t.blocos.map((bloco) => (
              <div key={bloco.titulo}>
                <h3>{bloco.titulo}</h3>
                <p>{bloco.texto}</p>
              </div>
            ))}
          </div>
          <div className="privacidade__acoes">
            <ApagarDados etapa={etapa} setEtapa={setEtapa} />
            {etapa !== 'confirmar' && (
              <button type="button" className="botao privacidade__fechar" onClick={fechar}>
                {t.fechar}
              </button>
            )}
          </div>
        </div>
      </dialog>
    </>
  )
}

// O botão vira pergunta no mesmo lugar e, depois, aviso de que foi feito. O foco começa em
// Cancelar (a saída segura), volta ao botão na desistência e vai para o aviso no fim.
function ApagarDados({ etapa, setEtapa }) {
  const t = textos.privacidade
  const { apagarDados } = useCarrinho()
  const idPergunta = useId()
  const refApagar = useRef(null)
  const refCancelar = useRef(null)
  const refAviso = useRef(null)

  useEffect(() => {
    if (etapa === 'confirmar') refCancelar.current?.focus()
    if (etapa === 'apagado') refAviso.current?.focus()
  }, [etapa])

  const cancelar = () => {
    flushSync(() => setEtapa('inicio'))
    refApagar.current?.focus()
  }
  const apagar = () => {
    apagarDados()
    setEtapa('apagado')
  }

  if (etapa === 'apagado') {
    return (
      <p ref={refAviso} tabIndex={-1} className="privacidade__aviso">
        {t.apagado}
      </p>
    )
  }
  if (etapa === 'confirmar') {
    return (
      <div className="privacidade__confirmar" role="group" aria-labelledby={idPergunta}>
        <p id={idPergunta}>{t.apagarPergunta}</p>
        <button type="button" className="botao" onClick={apagar}>
          {t.apagarSim}
        </button>
        <button ref={refCancelar} type="button" className="privacidade__link" onClick={cancelar}>
          {t.cancelar}
        </button>
      </div>
    )
  }
  return (
    <button ref={refApagar} type="button" className="privacidade__link" onClick={() => setEtapa('confirmar')}>
      {t.apagar}
    </button>
  )
}
