"use client"

import { useEffect, useState } from "react"
import { useRouter, usePathname } from "next/navigation"
import { Briefcase, ChevronRight, FileDown, FolderOpen, Home, Languages, Mail, User } from "lucide-react"
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import type { Locale } from "@/lib/i18n/config"
import { href, type Dictionary } from "@/lib/i18n/dictionary"

const OPEN_EVENT = "palette:open"
export function openPalette() {
  window.dispatchEvent(new Event(OPEN_EVENT))
}

type Item = { slug: string; title: string }

export function CommandPalette({ locale, dict, projects, email, cv }: { locale: Locale; dict: Dictionary; projects: Item[]; email: string; cv: string }) {
  const [open, setOpen] = useState(false)
  const router = useRouter()
  const pathname = usePathname()
  const other: Locale = locale === "es" ? "en" : "es"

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

  const go = (path: string) => {
    setOpen(false)
    router.push(href(path, locale))
  }

  const run = (fn: () => void) => () => {
    setOpen(false)
    fn()
  }

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder={dict.palette.placeholder} className="font-mono" />
      <CommandList className="font-mono">
        <CommandEmpty>{dict.palette.empty}</CommandEmpty>
        <CommandGroup heading={dict.palette.go}>
          <CommandItem onSelect={() => go("/")}>
            <Home aria-hidden /> cd ~/
          </CommandItem>
          <CommandItem onSelect={() => go("/services")}>
            <Briefcase aria-hidden /> cd ~/{dict.nav.services}
          </CommandItem>
          <CommandItem onSelect={() => go("/projects")}>
            <FolderOpen aria-hidden /> cd ~/{dict.nav.projects}
          </CommandItem>
          <CommandItem onSelect={() => go("/about")}>
            <User aria-hidden /> cd ~/{dict.nav.about}
          </CommandItem>
        </CommandGroup>
        <CommandGroup heading={dict.meta.projects}>
          {projects.map((p) => (
            <CommandItem key={p.slug} value={`${p.slug} ${p.title}`} onSelect={() => go(`/projects/${p.slug}`)}>
              <ChevronRight className="text-primary" aria-hidden />
              {p.title}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="$">
          <CommandItem
            onSelect={run(() => {
              document.cookie = `NEXT_LOCALE=${other}; path=/; max-age=31536000; samesite=lax`
              router.push(href(pathname.replace(/^\/(es|en)/, "") || "/", other))
            })}
          >
            <Languages aria-hidden /> lang {other} · {dict.palette.lang}
          </CommandItem>
          <CommandItem onSelect={run(() => window.open(cv, "_blank"))}>
            <FileDown aria-hidden /> {dict.hero.downloadCv} · {dict.palette.cv}
          </CommandItem>
          <CommandItem onSelect={run(() => navigator.clipboard?.writeText(email))}>
            <Mail aria-hidden /> {email} · {dict.palette.email}
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  )
}
