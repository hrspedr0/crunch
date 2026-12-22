import { useEffect, useId, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import {
  catalogo,
  ENDERECO_MAX,
  ID_GAVETA,
  lerValor,
  linkWhatsApp,
  MODOS,
  montarMensagem,
  NOME_MAX,
  numeroWhatsApp,
  OBSERVACAO_MAX,
  PAGAMENTOS,
  QUANTIDADE_MAX,
  TROCO_MAX,
  useCarrinho,
} from '../context/carrinho.js'
import { formatarPreco, textos } from '../data/menu.js'
import './CartDrawer.css'

// Gaveta lateral do carrinho. <dialog> modal: o resto da página fica inerte (o foco
// não sai daqui), Esc fecha e o foco volta para quem abriu.
// Sem VITE_WHATSAPP, "Pedir" mostra a mensagem num balão de WhatsApp com "Copiar" (modo demonstração).
export default function CartDrawer() {
  const t = textos.carrinho
  const carrinho = useCarrinho()
  const { itens, cliente, total, aberto, fechar } = carrinho
  const refDialogo = useRef(null)
  const refTitulo = useRef(null)
  const refQuemAbriu = useRef(null)
  const [mensagemDemo, setMensagemDemo] = useState(null)
  const [enviado, setEnviado] = useState(false)
  const [confirmando, setConfirmando] = useState(false)
  const [aviso, setAviso] = useState('') // leitor de tela: removido, esvaziado

  // Estado do React → <dialog>.
  useEffect(() => {
    const dialogo = refDialogo.current
    if (aberto && !dialogo.open) {
      refQuemAbriu.current = document.activeElement
      dialogo.showModal()
    } else if (!aberto && dialogo.open) {
      dialogo.close()
    }
  }, [aberto])

  // <dialog> → estado do React (Esc, botão Fechar, clique fora). Devolve o foco
  // a quem abriu caso o navegador não devolva sozinho.
  const aoFechar = () => {
    fechar()
    setMensagemDemo(null)
    setEnviado(false)
    setConfirmando(false)
    setAviso('')
    const quem = refQuemAbriu.current
    if (quem?.isConnected && document.activeElement !== quem) quem.focus()
  }

  // Clique no fundo escurecido fecha. Só conta se o clique COMEÇOU no fundo:
  // arrastar a seleção de um campo para fora não fecha a gaveta.
  const cliqueComecouFora = useRef(false)
  const aoPressionar = (evento) => {
    cliqueComecouFora.current = evento.target === evento.currentTarget
  }
  const aoClicar = (evento) => {
    if (cliqueComecouFora.current && evento.target === evento.currentTarget) fechar()
  }

  const aoRemover = (id) => {
    carrinho.remover(id)
    setAviso(t.removido(catalogo.get(id)?.nome ?? ''))
    // O botão sumiu com o item: o foco vai para o título da gaveta.
    refTitulo.current?.focus()
  }

  const aoEsvaziar = () => {
    carrinho.esvaziar()
    setMensagemDemo(null)
    setEnviado(false)
    setConfirmando(false)
    setAviso(t.esvaziado)
    refTitulo.current?.focus()
  }

  const aoVoltar = () => {
    setMensagemDemo(null)
    setEnviado(false)
    refTitulo.current?.focus() // o botão Voltar some com a vista
  }

  const aoPedir = (mensagem) => {
    setAviso('')
    setConfirmando(false)
    if (numeroWhatsApp) {
      setEnviado(true)
      const janela = window.open(linkWhatsApp(mensagem), '_blank')
      if (janela) janela.opener = null
      else window.location.href = linkWhatsApp(mensagem) // bloqueador de pop-up
    } else {
      setMensagemDemo(mensagem)
    }
  }

  const vazio = itens.length === 0

  return (
    <dialog
      ref={refDialogo}
      id={ID_GAVETA}
      className="gaveta"
      aria-labelledby={`${ID_GAVETA}-titulo`}
      onClose={aoFechar}
      onPointerDown={aoPressionar}
      onClick={aoClicar}
    >
      <div className="gaveta__painel" data-tema="marca">
        <header className="gaveta__cabeca">
          <h2 id={`${ID_GAVETA}-titulo`} ref={refTitulo} tabIndex={-1} className="gaveta__titulo">
            {t.titulo}
          </h2>
          <button type="button" className="gaveta__fechar" aria-label={t.fecharRotulo} onClick={fechar}>
            <span aria-hidden="true">×</span>
            <span className="gaveta__fechar-texto" aria-hidden="true">
              {t.fechar}
            </span>
          </button>
        </header>

        <p className="sr-only" role="status">
          {aviso}
        </p>

        {mensagemDemo ? (
          <ModoDemonstracao
            mensagem={mensagemDemo}
            aoVoltar={aoVoltar}
            aoRecomecar={aoEsvaziar}
          />
        ) : enviado ? (
          <PedidoEnviado aoVoltar={aoVoltar} aoRecomecar={aoEsvaziar} />
        ) : vazio ? (
          <div className="gaveta__corpo gaveta__vazio">
            <p className="gaveta__vazio-titulo">{t.vazio}</p>
            <p>{t.vazioDica}</p>
            <a className="botao" href="#linhas" onClick={fechar}>
              {t.verCardapio}
            </a>
          </div>
        ) : (
          <Pedido
            carrinho={carrinho}
            cliente={cliente}
            total={total}
            confirmando={confirmando}
            setConfirmando={setConfirmando}
            aoRemover={aoRemover}
            aoEsvaziar={aoEsvaziar}
            aoPedir={aoPedir}
          />
        )}
      </div>
    </dialog>
  )
}

function Pedido({
  carrinho,
  cliente,
  total,
  confirmando,
  setConfirmando,
  aoRemover,
  aoEsvaziar,
  aoPedir,
}) {
  const t = textos.carrinho
  const { itens, mudarQuantidade, mudarObservacao, mudarCliente } = carrinho
  const id = useId()
  const idForm = `${id}-form`
  const [erros, setErros] = useState({})
  const refNome = useRef(null)
  const refEndereco = useRef(null)
  const refPagamento = useRef(null)
  const refTroco = useRef(null)
  const entrega = cliente.modo === 'entrega'

  const aoEnviar = (evento) => {
    evento.preventDefault()
    const novos = {}
    if (!cliente.nome.trim()) novos.nome = t.erroNome
    if (entrega && !cliente.endereco.trim()) novos.endereco = t.erroEndereco
    if (!cliente.pagamento) novos.pagamento = t.erroPagamento
    if (cliente.pagamento === 'dinheiro' && cliente.troco.trim()) {
      const troco = lerValor(cliente.troco)
      if (troco === null) novos.troco = t.erroTroco
      else if (troco < total) novos.troco = t.erroTrocoMenor(formatarPreco(total))
    }
    setErros(novos)
    if (novos.nome) return refNome.current?.focus()
    if (novos.endereco) return refEndereco.current?.focus()
    if (novos.pagamento) return refPagamento.current?.focus()
    if (novos.troco) return refTroco.current?.focus()
    aoPedir(montarMensagem({ itens, cliente }))
  }

  const mudarCampo = (campo, valor) => {
    mudarCliente({ [campo]: valor })
    if (erros[campo]) setErros((atuais) => ({ ...atuais, [campo]: undefined }))
  }

  return (
    <>
      <form id={idForm} className="gaveta__corpo" noValidate onSubmit={aoEnviar}>
        <ul className="gaveta__itens" role="list" aria-label={t.listaRotulo}>
          {itens.map((item) => (
            <ItemDoCarrinho
              key={item.id}
              item={item}
              aoMudarQuantidade={mudarQuantidade}
              aoMudarObservacao={mudarObservacao}
              aoRemover={aoRemover}
            />
          ))}
        </ul>

        <Esvaziar confirmando={confirmando} setConfirmando={setConfirmando} aoEsvaziar={aoEsvaziar} />

        <fieldset className="gaveta__dados">
          <legend className="gaveta__secao-titulo">{t.dadosTitulo}</legend>

          <div className="campo">
            <label className="campo__rotulo" htmlFor={`${id}-nome`}>
              {t.nome}
            </label>
            <input
              ref={refNome}
              id={`${id}-nome`}
              className="campo__entrada"
              type="text"
              autoComplete="name"
              maxLength={NOME_MAX}
              required
              aria-invalid={erros.nome ? 'true' : undefined}
              aria-describedby={erros.nome ? `${id}-nome-erro` : undefined}
              value={cliente.nome}
              onChange={(e) => mudarCampo('nome', e.target.value)}
            />
            {erros.nome && (
              <p id={`${id}-nome-erro`} className="campo__erro">
                {erros.nome}
              </p>
            )}
          </div>

          <fieldset className="campo gaveta__modos">
            <legend className="campo__rotulo">{t.recebimento}</legend>
            <div className="gaveta__opcoes">
              {MODOS.map((modo) => (
                <label key={modo} className="gaveta__opcao">
                  <input
                    type="radio"
                    name={`${id}-modo`}
                    value={modo}
                    checked={cliente.modo === modo}
                    onChange={() => mudarCampo('modo', modo)}
                  />
                  {t.modos[modo]}
                </label>
              ))}
            </div>
          </fieldset>

          {entrega && (
            <div className="campo">
              <label className="campo__rotulo" htmlFor={`${id}-endereco`}>
                {t.endereco}
              </label>
              <p id={`${id}-endereco-dica`} className="campo__dica">
                {t.enderecoDica}
              </p>
              <textarea
                ref={refEndereco}
                id={`${id}-endereco`}
                className="campo__entrada"
                rows={3}
                autoComplete="street-address"
                maxLength={ENDERECO_MAX}
                required
                aria-invalid={erros.endereco ? 'true' : undefined}
                aria-describedby={`${id}-endereco-dica${erros.endereco ? ` ${id}-endereco-erro` : ''}`}
                value={cliente.endereco}
                onChange={(e) => mudarCampo('endereco', e.target.value)}
              />
              {erros.endereco && (
                <p id={`${id}-endereco-erro`} className="campo__erro">
                  {erros.endereco}
                </p>
              )}
              <p className="campo__dica">{t.taxaEntrega}</p>
            </div>
          )}

          <fieldset
            className="campo gaveta__modos"
            aria-describedby={erros.pagamento ? `${id}-pagamento-erro` : undefined}
          >
            <legend className="campo__rotulo">{t.pagamento}</legend>
            <div className="gaveta__opcoes">
              {PAGAMENTOS.map((forma, i) => (
                <label key={forma} className="gaveta__opcao">
                  <input
                    ref={i === 0 ? refPagamento : undefined}
                    type="radio"
                    name={`${id}-pagamento`}
                    value={forma}
                    required
                    checked={cliente.pagamento === forma}
                    onChange={() => mudarCampo('pagamento', forma)}
                  />
                  {t.pagamentos[forma](cliente.modo)}
                </label>
              ))}
            </div>
            {erros.pagamento && (
              <p id={`${id}-pagamento-erro`} className="campo__erro">
                {erros.pagamento}
              </p>
            )}
          </fieldset>

          {cliente.pagamento === 'dinheiro' && (
            <div className="campo">
              <label className="campo__rotulo" htmlFor={`${id}-troco`}>
                {t.troco}
              </label>
              <p id={`${id}-troco-dica`} className="campo__dica">
                {t.trocoDica}
              </p>
              <input
                ref={refTroco}
                id={`${id}-troco`}
                className="campo__entrada"
                type="text"
                inputMode="decimal"
                autoComplete="off"
                maxLength={TROCO_MAX}
                aria-invalid={erros.troco ? 'true' : undefined}
                aria-describedby={`${id}-troco-dica${erros.troco ? ` ${id}-troco-erro` : ''}`}
                value={cliente.troco}
                onChange={(e) => mudarCampo('troco', e.target.value)}
              />
              {erros.troco && (
                <p id={`${id}-troco-erro`} className="campo__erro">
                  {erros.troco}
                </p>
              )}
            </div>
          )}

          <p className="gaveta__privacidade">{t.privacidade}</p>
        </fieldset>
      </form>

      <footer className="gaveta__rodape">
        <p className="gaveta__total">
          <span>{t.total}</span>
          <data value={(total / 100).toFixed(2)}>{formatarPreco(total)}</data>
        </p>
        <button type="submit" form={idForm} className="botao gaveta__pedir">
          {t.pedir}
        </button>
      </footer>
    </>
  )
}

function ItemDoCarrinho({ item, aoMudarQuantidade, aoMudarObservacao, aoRemover }) {
  const t = textos.carrinho
  const produto = catalogo.get(item.id)
  const id = useId()
  if (!produto) return null
  const { quantidade } = item
  // aria-disabled (e não disabled): o botão continua focável no limite, o foco não se perde.
  const noMinimo = quantidade <= 1
  const noMaximo = quantidade >= QUANTIDADE_MAX

  return (
    <li className="gaveta__item">
      <div className="gaveta__item-topo">
        <h3 className="gaveta__item-nome">{produto.nome}</h3>
        <p className="gaveta__item-preco">
          <data value={((produto.preco * quantidade) / 100).toFixed(2)}>
            {formatarPreco(produto.preco * quantidade)}
          </data>
        </p>
      </div>

      <div className="gaveta__item-acoes">
        <div className="quantidade" role="group" aria-label={`${t.quantidade}: ${produto.nome}`}>
          <button
            type="button"
            className="quantidade__botao"
            aria-label={t.diminuir(produto.nome)}
            aria-disabled={noMinimo ? 'true' : undefined}
            onClick={() => !noMinimo && aoMudarQuantidade(item.id, quantidade - 1)}
          >
            <span aria-hidden="true">−</span>
          </button>
          <output className="quantidade__valor" aria-live="polite">
            {quantidade}
          </output>
          <button
            type="button"
            className="quantidade__botao"
            aria-label={t.aumentar(produto.nome)}
            aria-disabled={noMaximo ? 'true' : undefined}
            onClick={() => !noMaximo && aoMudarQuantidade(item.id, quantidade + 1)}
          >
            <span aria-hidden="true">+</span>
          </button>
        </div>

        <button
          type="button"
          className="gaveta__remover"
          aria-label={t.removerRotulo(produto.nome)}
          onClick={() => aoRemover(item.id)}
        >
          {t.remover}
        </button>
      </div>

      <div className="campo">
        <label className="campo__rotulo campo__rotulo--p" htmlFor={`${id}-obs`}>
          {t.observacao}
        </label>
        <input
          id={`${id}-obs`}
          className="campo__entrada"
          type="text"
          maxLength={OBSERVACAO_MAX}
          placeholder={t.observacaoDica}
          value={item.observacao}
          onChange={(e) => aoMudarObservacao(item.id, e.target.value)}
        />
      </div>
    </li>
  )
}

// "Esvaziar carrinho" vira pergunta no mesmo lugar. O foco começa em Cancelar
// (a saída segura) e volta ao botão se a pessoa desistir.
function Esvaziar({ confirmando, setConfirmando, aoEsvaziar }) {
  const t = textos.carrinho
  const id = useId()
  const refAbrir = useRef(null)
  const refCancelar = useRef(null)

  useEffect(() => {
    if (confirmando) refCancelar.current?.focus()
  }, [confirmando])

  const cancelar = () => {
    flushSync(() => setConfirmando(false))
    refAbrir.current?.focus()
  }

  if (!confirmando) {
    return (
      <button
        ref={refAbrir}
        type="button"
        className="gaveta__link gaveta__esvaziar"
        onClick={() => setConfirmando(true)}
      >
        {t.esvaziar}
      </button>
    )
  }
  return (
    <div className="gaveta__confirmar" role="group" aria-labelledby={`${id}-pergunta`}>
      <p id={`${id}-pergunta`}>{t.esvaziarPergunta}</p>
      <div className="gaveta__confirmar-acoes">
        <button type="button" className="botao" onClick={aoEsvaziar}>
          {t.esvaziarSim}
        </button>
        <button ref={refCancelar} type="button" className="gaveta__link" onClick={cancelar}>
          {t.cancelar}
        </button>
      </div>
    </div>
  )
}

// Depois de abrir o WhatsApp: o site não sabe se a mensagem foi mesmo enviada, por isso
// pergunta, e o carrinho só esvazia quando a pessoa confirma.
function PedidoEnviado({ aoVoltar, aoRecomecar }) {
  const t = textos.carrinho
  const id = useId()
  const refTitulo = useRef(null)
  useEffect(() => refTitulo.current?.focus(), [])

  return (
    <>
      <section className="gaveta__corpo gaveta__enviado" aria-labelledby={`${id}-titulo`}>
        <h3 id={`${id}-titulo`} ref={refTitulo} tabIndex={-1} className="gaveta__secao-titulo">
          {t.enviadoTitulo}
        </h3>
        <p>{t.enviadoTexto}</p>
        <button type="button" className="botao" onClick={aoRecomecar}>
          {t.novoPedido}
        </button>
      </section>

      <footer className="gaveta__rodape">
        <button type="button" className="gaveta__link" onClick={aoVoltar}>
          {t.voltar}
        </button>
      </footer>
    </>
  )
}

// *negrito* e _itálico_ do WhatsApp aplicados, linha a linha (como o aplicativo faz,
// a marcação não atravessa quebra de linha). O resto do texto passa como está.
const MARCACAO = /(\*[^*\n]+\*|_[^_\n]+_)/g

function MensagemFormatada({ texto }) {
  return texto.split(MARCACAO).map((parte, i) => {
    if (i % 2 === 0) return parte
    // Uma marcação dentro da outra também vale (observação em itálico com *negrito*).
    const miolo = <MensagemFormatada texto={parte.slice(1, -1)} />
    return parte[0] === '*' ? <strong key={i}>{miolo}</strong> : <em key={i}>{miolo}</em>
  })
}

const horaAgora = () => new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })

// A prévia mostra a mensagem como chegaria no WhatsApp; o texto cru (com * e _) só vai
// para "Copiar mensagem". Sem a API de cópia, o texto cru aparece num campo já selecionado.
function ModoDemonstracao({ mensagem, aoVoltar, aoRecomecar }) {
  const t = textos.carrinho
  const id = useId()
  const refTitulo = useRef(null)
  const refTexto = useRef(null)
  const [status, setStatus] = useState('')
  const [copiaManual, setCopiaManual] = useState(false)
  const [hora] = useState(horaAgora)

  // A vista troca de conteúdo: o foco vai para o título dela.
  useEffect(() => refTitulo.current?.focus(), [])

  // O campo de cópia manual acabou de aparecer: seleciona o texto para copiar à mão.
  useEffect(() => {
    if (copiaManual) refTexto.current?.select()
  }, [copiaManual])

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(mensagem)
      setStatus(t.copiado)
    } catch {
      // Sem a API (http sem TLS, navegador antigo).
      if (copiaManual) refTexto.current?.select()
      setCopiaManual(true)
      setStatus(t.erroCopiar)
    }
  }

  return (
    <>
      <section className="gaveta__corpo gaveta__demo" aria-labelledby={`${id}-titulo`}>
        <h3 id={`${id}-titulo`} ref={refTitulo} tabIndex={-1} className="gaveta__secao-titulo">
          {t.demoTitulo}
        </h3>
        <p>{t.demoTexto}</p>

        <figure className="whats" aria-labelledby={`${id}-mensagem-rotulo`}>
          <figcaption id={`${id}-mensagem-rotulo`} className="sr-only">
            {t.demoMensagemRotulo}
          </figcaption>
          <div className="whats__balao">
            <p className="whats__texto">
              <MensagemFormatada texto={mensagem} />
            </p>
            <p className="whats__hora" aria-hidden="true">
              {hora} <span className="whats__visto">✓✓</span>
            </p>
          </div>
        </figure>

        <div className="gaveta__copiar">
          <button type="button" className="botao" onClick={copiar}>
            {t.copiar}
          </button>
          <p role="status" className="gaveta__status">
            {status}
          </p>
        </div>

        {copiaManual && (
          <>
            <label className="sr-only" htmlFor={`${id}-mensagem`}>
              {t.demoMensagemRotulo}
            </label>
            <textarea
              ref={refTexto}
              id={`${id}-mensagem`}
              className="gaveta__mensagem"
              readOnly
              rows={Math.min(16, mensagem.split('\n').length + 1)}
              value={mensagem}
            />
          </>
        )}
      </section>

      <footer className="gaveta__rodape">
        <p className="gaveta__total">{t.enviadoTitulo}</p>
        <div className="gaveta__confirmar-acoes">
          <button type="button" className="botao" onClick={aoRecomecar}>
            {t.novoPedido}
          </button>
          <button type="button" className="gaveta__link" onClick={aoVoltar}>
            {t.voltar}
          </button>
        </div>
      </footer>
    </>
  )
}
