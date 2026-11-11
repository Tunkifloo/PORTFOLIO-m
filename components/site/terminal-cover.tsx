"use client"

import { useEffect, useRef, useState } from "react"
import type { ProjectCover } from "@/lib/content/types"
import { cn } from "@/lib/utils"

type TerminalCoverData = Extract<ProjectCover, { type: "terminal" }>

/**
 * Portada de proyectos sin interfaz: una mini sesión con comandos del propio proyecto.
 * Se escribe una vez al entrar en pantalla y se repite al pasar el mouse.
 * Con movimiento reducido muestra el estado final.
 */
export function TerminalCover({ cover, className, compact }: { cover: TerminalCoverData; className?: string; compact?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const total = cover.lines.reduce((n, l) => n + l.text.length, 0)
  const [chars, setChars] = useState(total)
  const run = useRef(0)

  const play = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = ++run.current
    let n = 0
    setChars(0)
    const tick = () => {
      if (id !== run.current) return
      n += 2
      setChars(Math.min(n, total))
      if (n < total) setTimeout(tick, 18)
    }
    setTimeout(tick, 120)
  }

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          play()
          io.disconnect()
        }
      },
      { threshold: 0.4 },
    )
    io.observe(el)
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  let budget = chars
  return (
    <div
      ref={ref}
      onMouseEnter={play}
      aria-hidden
      className={cn("flex h-full w-full flex-col bg-pane font-mono", compact ? "text-[11px]" : "text-xs md:text-[13px]", className)}
    >
      <div className="flex items-center gap-2 border-b px-3 py-1.5 text-[11px] text-comment">
        <span>{cover.title}</span>
        <span className="h-px flex-1 bg-border" />
        <span>zsh</span>
      </div>
      <div className="flex flex-1 flex-col justify-center gap-1 px-4 py-3 leading-relaxed">
        {cover.lines.map((line, i) => {
          const shown = line.text.slice(0, Math.max(0, budget))
          budget -= line.text.length
          const visible = shown.length > 0 || (i === 0 && chars === 0)
          return (
            <div key={i} className={cn("whitespace-pre truncate", !visible && "invisible")}>
              {line.prompt && <span className="text-primary">$ </span>}
              <span className={cn(line.tone === "ok" && "text-success", line.tone === "muted" && "text-muted-foreground", !line.tone && "text-foreground")}>
                {shown}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
