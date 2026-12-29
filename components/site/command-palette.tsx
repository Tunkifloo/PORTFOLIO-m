"use client"

import { useEffect, useState } from "react"
import dynamic from "next/dynamic"
import type { PaletteProps } from "./palette-dialog"

const PaletteDialog = dynamic(() => import("./palette-dialog"), { ssr: false })

const OPEN_EVENT = "palette:open"
export function openPalette() {
  window.dispatchEvent(new Event(OPEN_EVENT))
}

/** Escucha el atajo; el diálogo (cmdk) se descarga recién la primera vez que se abre. */
export function CommandPalette(props: PaletteProps) {
  const [open, setOpen] = useState(false)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const onOpen = () => setOpen(true)
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement
      const typing = target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault()
        setOpen((v) => !v)
      }
    }
    window.addEventListener(OPEN_EVENT, onOpen)
    window.addEventListener("keydown", onKey)
    return () => {
      window.removeEventListener(OPEN_EVENT, onOpen)
      window.removeEventListener("keydown", onKey)
    }
  }, [])

  useEffect(() => {
    if (open) setLoaded(true)
  }, [open])

  return loaded ? <PaletteDialog {...props} open={open} setOpen={setOpen} /> : null
}
