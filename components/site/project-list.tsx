"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import type { Project, ProjectCategory } from "@/lib/content/types"
import type { Locale } from "@/lib/i18n/config"
import { formatPeriod, href, type Dictionary } from "@/lib/i18n/dictionary"
import { cn } from "@/lib/utils"
import { TerminalCover } from "./terminal-cover"
import Image from "next/image"

const FILTERS: (ProjectCategory | "all")[] = ["all", "ai", "web", "cloud"]

/** `ls -l` de proyectos: filtros como flags, filas con miniatura, tipo, fecha y stack. */
export function ProjectList({ projects, locale, dict }: { projects: Project[]; locale: Locale; dict: Dictionary }) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("all")
  const list = useMemo(() => (filter === "all" ? projects : projects.filter((p) => p.category === filter)), [filter, projects])

  return (
    <div className="space-y-6">
      <div data-reveal role="toolbar" aria-label="Filtros" className="flex flex-wrap gap-2 font-mono text-sm">
        {FILTERS.map((f) => {
          const label = f === "all" ? dict.projects.all : `--${dict.category[f]}`
          const count = f === "all" ? projects.length : projects.filter((p) => p.category === f).length
          return (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={cn(
                "rounded border px-3 py-1.5 transition-colors",
                filter === f ? "border-primary bg-primary text-primary-foreground" : "text-muted-foreground hover:border-primary/60 hover:text-foreground",
              )}
            >
              {label} <span className={cn("tabular", filter === f ? "opacity-70" : "text-comment")}>{count}</span>
            </button>
          )
        })}
      </div>

      <ul data-reveal className="pane divide-y overflow-hidden">
        {list.map((p) => (
          <li key={p.slug}>
            <Link
              href={href(`/projects/${p.slug}`, locale)}
              className="group grid items-center gap-x-6 gap-y-3 p-4 transition-colors hover:bg-pane-raised md:grid-cols-[10rem_minmax(0,1fr)_auto] md:p-5"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded border md:w-40">
                {p.cover.type === "image" ? (
                  <Image src={p.cover.src} alt="" fill sizes="160px" className="object-cover object-top" />
                ) : (
                  <TerminalCover cover={p.cover} compact />
                )}
              </div>
              <div className="min-w-0 space-y-1.5">
                <h3 className="text-lg font-semibold tracking-tight text-balance group-hover:text-primary transition-colors">{p.title[locale]}</h3>
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted-foreground">
                  <span className={cn("flag", p.kind === "production" && "border-primary/50 text-primary")}>{dict.kind[p.kind]}</span>
                  <span className="flag">--{dict.category[p.category]}</span>
                  <span className="tabular">{formatPeriod(p.period, locale)}</span>
                </div>
                <p className="max-w-[72ch] text-pretty text-[0.95rem] leading-relaxed text-muted-foreground">{p.summary[locale]}</p>
                <p className="font-mono text-xs text-comment">{p.stack.slice(0, 6).join(" · ")}</p>
              </div>
              <ArrowUpRight className="hidden h-5 w-5 text-comment transition-transform duration-300 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary md:block" aria-hidden />
            </Link>
          </li>
        ))}
        {list.length === 0 && <li className="p-8 text-center font-mono text-sm text-muted-foreground">{dict.projects.empty}</li>}
      </ul>
    </div>
  )
}
