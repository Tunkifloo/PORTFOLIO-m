"use client"

import { useEffect, useRef } from "react"

type Cell = { x: number; y: number; angle: number; target: number; len: number; heat: number }

/**
 * Fondo interactivo: una cuadrícula de trazos cortos en grafito que giran de a 90° al azar
 * y, cerca del cursor o del dedo, se encienden en ámbar y giran más rápido.
 * Inspirado en "Background Rotating Squares" (codepen.io/AzazelN28/pen/QJpzZV), reescrito para este sitio.
 *
 * Rendimiento: canvas único y fijo, densidad menor en móvil, ~30 fps en pantallas táctiles
 * y ~20 fps cuando nadie mueve el puntero; los trazos quietos se dibujan sin transformar. Se pausa con la pestaña oculta y queda estático con prefers-reduced-motion.
 */
export function StrokeField() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const coarse = window.matchMedia("(pointer: coarse)").matches
    const step = coarse ? 26 : 22
    const radius = coarse ? 110 : 130
    const activeMs = coarse ? 33 : 16
    const idleMs = 50

    // Colores leídos del sistema de diseño (variables HSL de :root)
    const css = getComputedStyle(document.documentElement)
    const fg = css.getPropertyValue("--foreground").trim() || "41 33% 89%"
    const amber = css.getPropertyValue("--primary").trim() || "38 92% 56%"

    let cells: Cell[] = []
    let width = 0
    let height = 0
    const pointer = { x: -9999, y: -9999, active: false }
    let raf = 0
    let last = 0
    let lastMove = -9999

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      cells = []
      for (let y = step / 2; y < height + step; y += step) {
        for (let x = step / 2; x < width + step; x += step) {
          if (Math.random() > 0.5) continue
          const a = Math.floor(Math.random() * 4) * (Math.PI / 2)
          cells.push({ x, y, angle: a, target: a, len: Math.random() < 0.5 ? 8 : 4, heat: 0 })
        }
      }
    }

    // `k` = cuadros de 60 fps transcurridos: la velocidad del giro no depende de los fps.
    const draw = (k = 1) => {
      const ease = 1 - Math.pow(1 - 0.14, k)
      const warm = 1 - Math.pow(1 - 0.1, k)
      const idle = `hsl(${fg} / 0.1)`
      ctx.clearRect(0, 0, width, height)
      ctx.fillStyle = idle
      for (const c of cells) {
        const d = pointer.active ? Math.hypot(c.x - pointer.x, c.y - pointer.y) : 9999
        const near = Math.max(0, 1 - d / radius)
        c.heat += (near - c.heat) * warm
        if (!reduce) {
          if (Math.random() < (0.0025 + near * 0.06) * k) c.target += Math.PI / 2
          c.angle += (c.target - c.angle) * ease
          if (Math.abs(c.target - c.angle) < 0.01) c.angle = c.target
        }
        // Trazo quieto y frío (casi todos): un rectángulo recto, sin rotar ni cambiar de color.
        if (c.angle === c.target && c.heat <= 0.04) {
          if (Math.round(c.angle / (Math.PI / 2)) % 2 === 0) ctx.fillRect(c.x - c.len / 2, c.y - 1, c.len, 2)
          else ctx.fillRect(c.x - 1, c.y - c.len / 2, 2, c.len)
          continue
        }
        ctx.save()
        ctx.translate(c.x, c.y)
        ctx.rotate(c.angle)
        ctx.fillStyle =
          c.heat > 0.04 ? `hsl(${amber} / ${0.18 + c.heat * 0.62})` : idle
        ctx.fillRect(-c.len / 2, -1, c.len, 2)
        ctx.restore()
      }
    }

    const loop = (t: number) => {
      raf = requestAnimationFrame(loop)
      const elapsed = t - last
      // -2 ms: sin margen, a 60 Hz se perdería uno de cada dos cuadros
      if (elapsed < (t - lastMove < 1500 ? activeMs : idleMs) - 2) return
      last = t
      draw(Math.min(elapsed / 16.7, 4))
    }

    const start = () => {
      cancelAnimationFrame(raf)
      if (reduce) {
        draw()
        return
      }
      raf = requestAnimationFrame(loop)
    }

    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX
      pointer.y = e.clientY
      pointer.active = true
      lastMove = performance.now()
    }
    const onLeave = () => {
      pointer.active = false
    }
    let resizeTimer: ReturnType<typeof setTimeout> | undefined
    const onResize = () => {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(() => {
        // En móvil la barra del navegador cambia el alto al hacer scroll: solo reconstruir si cambia el ancho
        if (Math.abs(window.innerWidth - width) > 1 || (!coarse && Math.abs(window.innerHeight - height) > 1)) {
          build()
          if (reduce) draw()
        }
      }, 150)
    }
    const onVisibility = () => {
      if (document.hidden) cancelAnimationFrame(raf)
      else start()
    }

    build()
    start()
    window.addEventListener("pointermove", onMove, { passive: true })
    window.addEventListener("pointerdown", onMove, { passive: true })
    const onUp = () => {
      if (coarse) onLeave()
    }
    window.addEventListener("pointerup", onUp, { passive: true })
    document.documentElement.addEventListener("pointerleave", onLeave)
    window.addEventListener("resize", onResize)
    document.addEventListener("visibilitychange", onVisibility)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(resizeTimer)
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerdown", onMove)
      window.removeEventListener("pointerup", onUp)
      document.documentElement.removeEventListener("pointerleave", onLeave)
      window.removeEventListener("resize", onResize)
      document.removeEventListener("visibilitychange", onVisibility)
    }
  }, [])

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-0 h-full w-full" />
}
