import { useLayoutEffect, useRef } from 'react'

const SEM_MOVIMENTO = '(prefers-reduced-motion: reduce)'

export const movimentoReduzido = () => window.matchMedia(SEM_MOVIMENTO).matches

// Dispara uma animação de entrada, uma vez só, quando o elemento aparece na tela.
// O hook só marca `data-entrada`; o visual fica no CSS de cada componente:
//   espera → ainda não apareceu (só opacity, para não mudar a caixa que é medida);
//   vista  → roda a animação, com `--entrada-atraso` quando há fila.
// Sem IntersectionObserver ou com movimento reduzido nada é marcado: tudo já nasce visível.
//
// `seletor`: anima os filhos que combinam, em fila, com `intervalo` ms entre eles.
// `limiar`: fração visível que dispara. `ativa`: só começa quando for true.
// `esperarImagem`: cada alvo só entra com a própria imagem pronta (ou com erro, para o alt
// aparecer), senão a moldura entraria vazia em rede lenta.
export function useEntrada({ seletor, intervalo = 0, limiar = 0.25, ativa = true, esperarImagem = false } = {}) {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const raiz = ref.current
    if (!raiz || !ativa || !('IntersectionObserver' in window) || movimentoReduzido()) return

    const alvos = (seletor ? [...raiz.querySelectorAll(seletor)] : [raiz]).filter(
      (alvo) => alvo.dataset.entrada !== 'vista',
    )
    let proximaVez = 0 // a fila continua entre chamadas: quem chega logo depois espera sua vez

    let ligado = true

    const revelar = (alvo) => {
      if (!ligado) return
      const agora = performance.now()
      const inicio = Math.max(agora, proximaVez)
      proximaVez = inicio + intervalo
      alvo.style.setProperty('--entrada-atraso', `${Math.round(inicio - agora)}ms`)
      alvo.dataset.entrada = 'vista'
    }

    const observador = new IntersectionObserver(
      (entradas) => {
        for (const { isIntersecting, target } of entradas) {
          if (!isIntersecting) continue
          observador.unobserve(target)
          const imagem = esperarImagem && target.querySelector('img')
          if (imagem) imagem.decode().catch(() => {}).then(() => revelar(target))
          else revelar(target)
        }
      },
      { threshold: limiar },
    )

    for (const alvo of alvos) {
      alvo.dataset.entrada = 'espera'
      observador.observe(alvo)
    }
    return () => {
      ligado = false
      observador.disconnect()
    }
  }, [seletor, intervalo, limiar, ativa, esperarImagem])

  return ref
}
