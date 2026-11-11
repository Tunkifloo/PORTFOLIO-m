"use client"

import { useEffect, useRef, useState } from "react"
import { CornerDownLeft } from "lucide-react"

/**
 * Prompt que pregunta al invitado qué quiere construir. Las preguntas se escriben y borran en bucle
 * como placeholder; al escribir se detiene. Enter abre el correo con la idea ya redactada.
 */
export function IdeaPrompt({
  email,
  phrases,
  label,
  hint,
  send,
  subject,
  fallback,
}: {
  email: string
  phrases: string[]
  label: string
  hint: string
  send: string
  subject: string
  /** Para quien no tiene app de correo: Gmail web o copiar el mensaje. */
  fallback: { question: string; gmail: string; copy: string; copied: string }
}) {
  const [value, setValue] = useState("")
  const [placeholder, setPlaceholder] = useState(phrases[0])
  const [focused, setFocused] = useState(false)
  const [sent, setSent] = useState(false)
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    if (focused || value) return
    let i = 0
    let n = phrases[0].length
    let deleting = true
    const tick = () => {
      const phrase = phrases[i]
      if (deleting) {
        n--
        setPlaceholder(phrase.slice(0, n))
        if (n <= 0) {
          deleting = false
          i = (i + 1) % phrases.length
          timer.current = setTimeout(tick, 350)
          return
        }
        timer.current = setTimeout(tick, 22)
      } else {
        const next = phrases[i]
        n++
        setPlaceholder(next.slice(0, n))
        if (n >= next.length) {
          deleting = true
          timer.current = setTimeout(tick, 2200)
          return
        }
        timer.current = setTimeout(tick, 45 + Math.random() * 40)
      }
    }
    timer.current = setTimeout(tick, 2200)
    return () => clearTimeout(timer.current)
  }, [focused, value, phrases])

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const body = value.trim()
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`
    setSent(true)
  }

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(value.trim())}`
  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(`${email}\n${subject}\n\n${value.trim()}`)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {}
  }

  return (
    <form onSubmit={submit} className="pane overflow-hidden">
      <div className="pane-title">zsh · guest</div>
      <label className="flex items-baseline gap-0 px-4 pt-4 font-mono text-sm md:px-5 md:text-base">
        <span className="sr-only">{label}</span>
        <span aria-hidden className="shrink-0 whitespace-pre">
          <span className="prompt-user hidden sm:inline">guest@acisneros</span>
          <span className="text-comment hidden sm:inline">:</span>
          <span className="prompt-path">~</span>
          <span className="text-comment">$ </span>
        </span>
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={placeholder}
          aria-label={label}
          autoComplete="off"
          spellCheck={false}
          className="min-w-0 flex-1 bg-transparent text-foreground outline-none placeholder:text-muted-foreground"
        />
        <span aria-hidden className={`cursor ${focused || value ? "hidden" : ""}`} />
      </label>
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 pb-4 pt-3 md:px-5">
        {sent ? (
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted-foreground" aria-live="polite">
            <span>{fallback.question}</span>
            <a href={gmailUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
              {fallback.gmail}
            </a>
            <button type="button" onClick={copyMessage} className="text-primary hover:underline">
              {copied ? fallback.copied : fallback.copy}
            </button>
          </p>
        ) : (
          <p className="font-mono text-xs text-comment">{hint}</p>
        )}
        <button type="submit" className="cmd py-1.5 text-xs">
          {send} <CornerDownLeft className="h-3.5 w-3.5" aria-hidden />
        </button>
      </div>
    </form>
  )
}
