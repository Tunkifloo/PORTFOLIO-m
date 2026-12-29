"use client"

import { useRouter, usePathname } from "next/navigation"
import { Briefcase, ChevronRight, FileDown, FlaskConical, FolderOpen, Home, Languages, Mail, User } from "lucide-react"
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import { DialogDescription, DialogTitle } from "@/components/ui/dialog"
import type { Locale } from "@/lib/i18n/config"
import { href, type Dictionary } from "@/lib/i18n/dictionary"

export type PaletteProps = {
  locale: Locale
  dict: Dictionary
  projects: { slug: string; title: string }[]
  email: string
  cv: string
}

export default function PaletteDialog({ locale, dict, projects, email, cv, open, setOpen }: PaletteProps & { open: boolean; setOpen: (v: boolean) => void }) {
  const router = useRouter()
  const pathname = usePathname()
  const other: Locale = locale === "es" ? "en" : "es"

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
      <DialogTitle className="sr-only">{dict.nav.palette}</DialogTitle>
      <DialogDescription className="sr-only">{dict.palette.placeholder}</DialogDescription>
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
          <CommandItem onSelect={() => go("/research")}>
            <FlaskConical aria-hidden /> cd ~/{dict.nav.research}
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
