import { useCallback, useEffect, useMemo, useReducer, useState } from 'react'
import {
  CarrinhoContext,
  calcularTotal,
  carregarCarrinho,
  contarItens,
  reducerCarrinho,
  salvarCarrinho,
} from './carrinho.js'

// Pedido (itens + dados do cliente) no reducer, persistido no localStorage.
// Gaveta aberta e última adição são estado de tela: não persistem.
export function CartProvider({ children }) {
  const [pedido, dispatch] = useReducer(reducerCarrinho, undefined, carregarCarrinho)
  const [aberto, setAberto] = useState(false)
  // { id, vez }: `vez` cresce a cada adição, para o destaque do contador repetir
  // mesmo quando o item é o mesmo.
  const [ultimaAdicao, setUltimaAdicao] = useState(null)

  useEffect(() => salvarCarrinho(pedido), [pedido])

  const adicionar = useCallback((id) => {
    dispatch({ tipo: 'adicionar', id })
    setUltimaAdicao((anterior) => ({ id, vez: (anterior?.vez ?? 0) + 1 }))
  }, [])
  const mudarQuantidade = useCallback((id, quantidade) => dispatch({ tipo: 'quantidade', id, quantidade }), [])
  const remover = useCallback((id) => dispatch({ tipo: 'remover', id }), [])
  const esvaziar = useCallback(() => dispatch({ tipo: 'esvaziar' }), [])
  const apagarDados = useCallback(() => {
    dispatch({ tipo: 'apagar' })
    setUltimaAdicao(null)
  }, [])
  const mudarObservacao = useCallback((id, texto) => dispatch({ tipo: 'observacao', id, texto }), [])
  const mudarCliente = useCallback((dados) => dispatch({ tipo: 'cliente', dados }), [])
  const abrir = useCallback(() => setAberto(true), [])
  const fechar = useCallback(() => setAberto(false), [])

  const valor = useMemo(
    () => ({
      ...pedido,
      totalItens: contarItens(pedido.itens),
      total: calcularTotal(pedido.itens),
      ultimaAdicao,
      aberto,
      adicionar,
      mudarQuantidade,
      remover,
      esvaziar,
      apagarDados,
      mudarObservacao,
      mudarCliente,
      abrir,
      fechar,
    }),
    [pedido, ultimaAdicao, aberto, adicionar, mudarQuantidade, remover, esvaziar, apagarDados, mudarObservacao, mudarCliente, abrir, fechar],
  )

  return <CarrinhoContext.Provider value={valor}>{children}</CarrinhoContext.Provider>
}
