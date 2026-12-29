"use client"

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react"
import { usePathname } from "next/navigation"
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

/**
 * Decide por ruta, también en navegaciones dentro del sitio (el script de <head> solo corre
 * en la primera carga): se anima si hay movimiento permitido y la ruta no se vio en la sesión.
 */
function syncRouteAnimation(pathname: string) {
  let seen = false
  try {
    seen = !!sessionStorage.getItem("ses:" + pathname)
  } catch {}
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  document.documentElement.classList.toggle("anim", !reduce && !seen)
}

/** Marca la ruta como vista: la próxima visita en la sesión llega sin animación. */
export function markSessionSeen(pathname = location.pathname) {
  try {
    sessionStorage.setItem("ses:" + pathname, "1")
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
 * ([data-reveal]) aparece escalonada. El título y la descripción de cada página van sin
 * data-reveal a propósito: se ven de inmediato, sin esperar al tecleo (importa en móvil).
 */
export function Session({ command, children, immediate, path = "~", className, id, headingLevel = "h2", markSeen }: Props) {
  const root = useRef<HTMLElement>(null)
  const pathname = usePathname()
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
    if (markSeen) markSessionSeen(pathname)
  }

  useIsoLayoutEffect(() => {
    window.__sesReady = true
    syncRouteAnimation(pathname)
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
      // Todo el comando se escribe en ~0.5 s como máximo: el contenido no espera a los comandos largos.
      const pace = Math.min(38, 480 / command.length)
      const step = () => {
        n++
        setTyped(command.slice(0, n))
        if (n < command.length) {
          timer = setTimeout(step, pace * (0.6 + Math.random() * 0.8))
        } else {
          timer = setTimeout(reveal, 90)
        }
      }
      timer = setTimeout(step, immediate ? 60 : 160)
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

/**
 * Enter/Esc o un clic/tap saltan la animación de la página.
 * Se usa `click` y no `pointerdown`: en móvil, empezar a hacer scroll con el dedo dispara
 * pointerdown y cancelaba todas las animaciones al primer toque.
 */
export function SkipListener() {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!animating()) return
      const t = e.target as HTMLElement
      if (t.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName)) return
      if (e.key === "Escape" || e.key === "Enter") skipAll()
    }
    const onClick = () => {
      if (animating()) skipAll()
    }
    window.addEventListener("keydown", onKey)
    window.addEventListener("click", onClick)
    return () => {
      window.removeEventListener("keydown", onKey)
      window.removeEventListener("click", onClick)
    }
  }, [])
  return null
}
