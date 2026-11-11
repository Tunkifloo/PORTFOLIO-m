"use client"

import { useEffect, useLayoutEffect, useState } from "react"

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect

// Solo en el cliente: la primera página cargada no hace barrido.
let hasNavigated = false

/**
 * Transición entre páginas al estilo `clear`: una capa del color de fondo se retira de arriba
 * hacia abajo con una línea ámbar en el borde, y debajo queda la página nueva.
 * Se monta en cada navegación (template.tsx). Con movimiento reducido no hace nada.
 */
export function ClearSweep() {
  const [show, setShow] = useState(false)

  useIsoLayoutEffect(() => {
    if (!hasNavigated) {
      hasNavigated = true
      return
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    setShow(true)
  }, [])

  if (!show) return null
  return (
    <div aria-hidden className="clear-sweep pointer-events-none fixed inset-0 z-30" onAnimationEnd={() => setShow(false)}>
      <span className="clear-sweep-line" />
    </div>
  )
}
