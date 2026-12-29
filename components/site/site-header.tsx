"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Command } from "lucide-react"
import type { Locale } from "@/lib/i18n/config"
import { href, type Dictionary } from "@/lib/i18n/dictionary"
import { cn } from "@/lib/utils"
import { openPalette } from "./command-palette"

export function SiteHeader({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const pathname = usePathname()
  const rest = pathname.replace(/^\/(es|en)/, "") || "/"
  const other: Locale = locale === "es" ? "en" : "es"

  const items = [
    { path: "/", label: "~/" },
    { path: "/services", label: `~/${dict.nav.services}` },
    { path: "/projects", label: `~/${dict.nav.projects}` },
    { path: "/research", label: `~/${dict.nav.research}` },
    { path: "/about", label: `~/${dict.nav.about}` },
  ]
  const isActive = (p: string) => (p === "/" ? rest === "/" : rest.startsWith(p))

  const setLangCookie = () => {
    document.cookie = `NEXT_LOCALE=${other}; path=/; max-age=31536000; samesite=lax`
  }

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 supports-[backdrop-filter]:bg-background/80 supports-[backdrop-filter]:backdrop-blur-md">
      <div className="container flex h-14 items-center gap-6 font-mono text-sm">
        <Link href={href("/", locale)} className="shrink-0 text-foreground hover:text-primary transition-colors">
          <span className="text-success">guest</span>
          <span className="text-comment">@</span>
          <span>acisneros</span>
        </Link>

        <nav aria-label="Principal" className="hidden md:flex items-center gap-1">
          {items.map((it) => (
            <Link
              key={it.path}
              href={href(it.path, locale)}
              aria-current={isActive(it.path) ? "page" : undefined}
              className={cn(
                "rounded px-2.5 py-1.5 transition-colors",
                isActive(it.path) ? "bg-pane-raised text-primary" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {it.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <div role="group" aria-label={dict.lang.label} className="flex items-center rounded border text-xs">
            {(["es", "en"] as const).map((l) =>
              l === locale ? (
                <span key={l} aria-current="true" className="px-2 py-1 text-primary">
                  {l.toUpperCase()}
                </span>
              ) : (
                <Link
                  key={l}
                  href={href(rest, l)}
                  hrefLang={l}
                  lang={l}
                  onClick={setLangCookie}
                  className="px-2 py-1 text-muted-foreground hover:text-foreground"
                  aria-label={dict.lang.switchTo}
                >
                  {l.toUpperCase()}
                </Link>
              ),
            )}
          </div>
          <button
            type="button"
            onClick={openPalette}
            className="flex items-center gap-1.5 rounded border px-2 py-1 text-xs text-muted-foreground hover:text-foreground hover:border-primary/60 transition-colors"
            aria-label={dict.nav.palette}
          >
            <Command className="h-3.5 w-3.5" aria-hidden />
            <span className="hidden sm:inline">K</span>
          </button>
        </div>
      </div>
      <nav aria-label="Principal" className="md:hidden border-t">
        <div className="container flex items-center gap-1 overflow-x-auto py-1.5 font-mono text-[13px]">
          {items.map((it) => (
            <Link
              key={it.path}
              href={href(it.path, locale)}
              aria-current={isActive(it.path) ? "page" : undefined}
              className={cn(
                "shrink-0 rounded px-2.5 py-1.5",
                isActive(it.path) ? "bg-pane-raised text-primary" : "text-muted-foreground",
              )}
            >
              {it.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  )
}
