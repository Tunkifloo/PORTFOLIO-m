"use client"

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react"
import { cn } from "@/lib/utils"

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect
const SKIP_EVENT = "ses:skip"

declare global {
  interface Window {
    __sesReady?: boolean
  }
}

function animating() {
  return typeof document !== "undefined" && document.documentElement.classList.contains("anim")
}

/** Marca la ruta como vista: la próxima visita en la sesión llega sin animación. */
export function markSessionSeen() {
  try {
    sessionStorage.setItem("ses:" + location.pathname, "1")
  } catch {}
}

/** Termina todas las sesiones de la página de golpe (clic, Enter o Esc). */
export function skipAll() {
  window.dispatchEvent(new Event(SKIP_EVENT))
}

type Props = {
  command: string
  children?: ReactNode
  /** Escribe al montar en lugar de esperar a entrar en pantalla. */
  immediate?: boolean
  path?: string
  className?: string
  id?: string
  headingLevel?: "h1" | "h2" | "p"
  /** Al terminar, marca la ruta como vista en esta sesión. */
  markSeen?: boolean
}

/**
 * Una sección = un comando y su salida. El HTML del servidor trae todo visible;
 * en el cliente, si html.anim está activo, el comando se escribe y luego la salida
 * ([data-reveal]) aparece escalonada.
 */
export function Session({ command, children, immediate, path = "~", className, id, headingLevel = "h2", markSeen }: Props) {
  const root = useRef<HTMLElement>(null)
  const [typed, setTyped] = useState(command)
  const [typing, setTyping] = useState(false)
  const done = useRef(false)

  const reveal = () => {
    if (done.current) return
    done.current = true
    setTyped(command)
    setTyping(false)
    root.current?.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el, i) => {
      el.style.setProperty("--i", String(Math.min(i, 14)))
      el.classList.add("is-in")
    })
    if (markSeen) markSessionSeen()
  }

  useIsoLayoutEffect(() => {
    window.__sesReady = true
    if (!animating()) {
      done.current = true
      return
    }
    setTyped("")
  }, [])

  useEffect(() => {
    if (done.current) return
    const el = root.current
    if (!el) return
    let timer: ReturnType<typeof setTimeout> | undefined
    let started = false

    const start = () => {
      if (started) return
      started = true
      setTyping(true)
      let n = 0
      const step = () => {
        n++
        setTyped(command.slice(0, n))
        if (n < command.length) {
          timer = setTimeout(step, 28 + Math.random() * 38)
        } else {
          timer = setTimeout(reveal, 180)
        }
      }
      timer = setTimeout(step, 220)
    }

    const onSkip = () => {
      clearTimeout(timer)
      reveal()
    }
    window.addEventListener(SKIP_EVENT, onSkip)

    let io: IntersectionObserver | undefined
    if (immediate) start()
    else {
      io = new IntersectionObserver(
        (entries) => entries.some((e) => e.isIntersecting) && start(),
        { rootMargin: "0px 0px -15% 0px" },
      )
      io.observe(el)
    }
    return () => {
      clearTimeout(timer)
      io?.disconnect()
      window.removeEventListener(SKIP_EVENT, onSkip)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [command, immediate])

  const Heading = headingLevel
  return (
    <section ref={root} id={id} className={cn("scroll-mt-24", className)}>
      <Heading className="flex font-mono text-sm md:text-[0.95rem] font-normal leading-snug">
        <span className="shrink-0 whitespace-pre">
          <span className="prompt-user hidden sm:inline">guest@acisneros</span>
          <span className="text-comment hidden sm:inline">:</span>
          <span className="prompt-path">{path}</span>
          <span className="text-comment">$ </span>
        </span>
        <span className="min-w-0 text-foreground">
          {typed.split(" ").map((word, i) => (
            <span key={i}>
              {i > 0 && " "}
              <span className="whitespace-nowrap">{word}</span>
            </span>
          ))}
          {typing && <span aria-hidden className="cursor ml-0.5" />}
        </span>
      </Heading>
      {children}
    </section>
  )
}

/** Escucha Enter/Esc y clics para saltar la animación de toda la página. */
export function SkipListener() {
  useEffect(() => {
    if (!animating()) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter") skipAll()
    }
    const onClick = () => skipAll()
    window.addEventListener("keydown", onKey)
    window.addEventListener("pointerdown", onClick, { once: true })
    return () => {
      window.removeEventListener("keydown", onKey)
      window.removeEventListener("pointerdown", onClick)
    }
  }, [])
  return null
}
