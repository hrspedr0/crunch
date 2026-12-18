// Lógica do carrinho, sem JSX: contexto, reducer, persistência e mensagem do WhatsApp.
// O Provider fica em CartContext.jsx (o react-refresh pede arquivos só com componentes).
// O carrinho guarda só ids, quantidades e observações; nome e preço vêm sempre do menu.js,
// assim um preço alterado no cardápio nunca fica velho no localStorage.

import { createContext, useContext } from 'react'
import { extras, formatarPreco, linhas, textos } from '../data/menu.js'

export const CarrinhoContext = createContext(null)

export function useCarrinho() {
  const carrinho = useContext(CarrinhoContext)
  if (!carrinho) throw new Error('useCarrinho precisa estar dentro do <CartProvider>.')
  return carrinho
}

// id da gaveta (aria-controls do botão do cabeçalho).
export const ID_GAVETA = 'carrinho'

// --- Catálogo -----------------------------------------------------------------

export const catalogo = new Map(
  [...linhas.flatMap((linha) => linha.lanches), ...extras.flatMap((grupo) => grupo.itens)].map((item) => [
    item.id,
    item,
  ]),
)

// --- Limites ------------------------------------------------------------------

export const QUANTIDADE_MAX = 20
export const OBSERVACAO_MAX = 140
export const NOME_MAX = 60
export const ENDERECO_MAX = 200
export const TROCO_MAX = 12
export const MODOS = ['retirada', 'entrega']
export const PAGAMENTOS = ['pix', 'cartao', 'dinheiro']

// --- Estado e reducer -----------------------------------------------------------

export const estadoInicial = {
  itens: [], // { id, quantidade, observacao }
  // pagamento vazio = ainda não escolhido; troco é o texto digitado (opcional, só em dinheiro)
  cliente: { nome: '', modo: 'retirada', endereco: '', pagamento: '', troco: '' },
}

const limitar = (n) => Math.min(QUANTIDADE_MAX, Math.max(1, Math.trunc(n) || 1))

export function reducerCarrinho(estado, acao) {
  switch (acao.tipo) {
    case 'adicionar': {
      if (!catalogo.has(acao.id)) return estado
      const existe = estado.itens.some((item) => item.id === acao.id)
      const itens = existe
        ? estado.itens.map((item) =>
            item.id === acao.id ? { ...item, quantidade: limitar(item.quantidade + 1) } : item,
          )
        : [...estado.itens, { id: acao.id, quantidade: 1, observacao: '' }]
      return { ...estado, itens }
    }
    case 'quantidade':
      return {
        ...estado,
        itens: estado.itens.map((item) =>
          item.id === acao.id ? { ...item, quantidade: limitar(acao.quantidade) } : item,
        ),
      }
    case 'remover':
      return { ...estado, itens: estado.itens.filter((item) => item.id !== acao.id) }
    // Nome, endereço e pagamento ficam para o próximo pedido; o troco é deste.
    case 'esvaziar':
      return { itens: [], cliente: { ...estado.cliente, troco: '' } }
    // Política de privacidade: volta ao zero, inclusive os dados do cliente.
    case 'apagar':
      return estadoInicial
    case 'observacao':
      return {
        ...estado,
        itens: estado.itens.map((item) =>
          item.id === acao.id ? { ...item, observacao: acao.texto.slice(0, OBSERVACAO_MAX) } : item,
        ),
      }
    case 'cliente':
      return { ...estado, cliente: { ...estado.cliente, ...acao.dados } }
    default:
      return estado
  }
}

// --- Persistência (localStorage) ------------------------------------------------
// Só no aparelho do visitante; nada vai a servidor. Dado inválido ou de versão antiga
// é descartado em silêncio, e ids que saíram do cardápio somem.

const CHAVE = 'crunch:carrinho:v1'

const texto = (valor, max) => (typeof valor === 'string' ? valor.slice(0, max) : '')

export function carregarCarrinho() {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE))
    if (!salvo || !Array.isArray(salvo.itens)) return estadoInicial
    const vistos = new Set()
    const itens = salvo.itens
      .filter((item) => item && catalogo.has(item.id) && !vistos.has(item.id) && vistos.add(item.id))
      .map((item) => ({
        id: item.id,
        quantidade: limitar(item.quantidade),
        observacao: texto(item.observacao, OBSERVACAO_MAX),
      }))
    const cliente = salvo.cliente ?? {}
    return {
      itens,
      cliente: {
        nome: texto(cliente.nome, NOME_MAX),
        modo: MODOS.includes(cliente.modo) ? cliente.modo : 'retirada',
        endereco: texto(cliente.endereco, ENDERECO_MAX),
        pagamento: PAGAMENTOS.includes(cliente.pagamento) ? cliente.pagamento : '',
        troco: texto(cliente.troco, TROCO_MAX),
      },
    }
  } catch {
    return estadoInicial
  }
}

export function salvarCarrinho(estado) {
  try {
    // Nada a guardar: a chave sai do aparelho em vez de ficar lá vazia.
    if (estado === estadoInicial) localStorage.removeItem(CHAVE)
    else localStorage.setItem(CHAVE, JSON.stringify(estado))
  } catch {
    // Navegação privada ou cota cheia: o carrinho só não sobrevive ao recarregar.
  }
}

// --- Contas ---------------------------------------------------------------------

export const contarItens = (itens) => itens.reduce((soma, item) => soma + item.quantidade, 0)

export const calcularTotal = (itens) =>
  itens.reduce((soma, item) => soma + (catalogo.get(item.id)?.preco ?? 0) * item.quantidade, 0)

// "100", "100,50", "100.50", "R$ 1.000,00" → centavos; null se não for um valor.
export function lerValor(digitado) {
  const limpo = digitado.replace(/R\$|\s/gi, '')
  if (/^\d+([.,]\d{1,2})?$/.test(limpo)) return Math.round(Number(limpo.replace(',', '.')) * 100)
  if (/^\d{1,3}(\.\d{3})+(,\d{1,2})?$/.test(limpo)) {
    return Math.round(Number(limpo.replaceAll('.', '').replace(',', '.')) * 100)
  }
  return null
}

// --- WhatsApp -------------------------------------------------------------------
// Número em VITE_WHATSAPP (.env.local, fora do git): só dígitos, com DDI e DDD.
// Sem número válido, o site fica em modo demonstração.

export const numeroWhatsApp = (() => {
  const digitos = String(import.meta.env.VITE_WHATSAPP ?? '').replace(/\D/g, '')
  return digitos.length >= 10 && digitos.length <= 15 ? digitos : ''
})()

// Uma linha só: cada quebra vira ", " (endereço vem de textarea) e espaços repetidos, um.
const umaLinha = (valor) =>
  valor
    .split(/\n+/)
    .map((parte) => parte.replace(/\s+/g, ' ').trim().replace(/,$/, ''))
    .filter(Boolean)
    .join(', ')

export function montarMensagem({ itens, cliente }) {
  const m = textos.carrinho.mensagem
  const linhasItens = itens.flatMap((item) => {
    const produto = catalogo.get(item.id)
    if (!produto) return []
    const linha = `${item.quantidade}x ${produto.nome} — ${formatarPreco(produto.preco * item.quantidade)}`
    const obs = umaLinha(item.observacao)
    return obs ? [linha, `   _${m.obs}: ${obs}_`] : [linha]
  })

  const entrega = cliente.modo === 'entrega'
  const troco = cliente.pagamento === 'dinheiro' ? lerValor(cliente.troco) : null
  const pagamento =
    textos.carrinho.pagamentos[cliente.pagamento](cliente.modo) +
    (troco ? ` (${m.troco(formatarPreco(troco))})` : '')
  return [
    `*${m.titulo}*`,
    '',
    `*${m.nome}:* ${umaLinha(cliente.nome)}`,
    entrega ? `*${m.entrega}:* ${umaLinha(cliente.endereco)}` : `*${m.retirada}*`,
    `*${m.pagamento}:* ${pagamento}`,
    '',
    ...linhasItens,
    '',
    `*${m.total}: ${formatarPreco(calcularTotal(itens))}*`,
    ...(entrega ? [`_${m.taxa}_`] : []),
  ]
    .join('\n')
    // "R$" nunca se separa do valor, nem no que o cliente digitou nas observações.
    .replace(/R\$[^\S\n]*(?=\d)/g, 'R$\u00A0')
}

export const linkWhatsApp = (mensagem = '') =>
  `https://wa.me/${numeroWhatsApp}${mensagem ? `?text=${encodeURIComponent(mensagem)}` : ''}`
