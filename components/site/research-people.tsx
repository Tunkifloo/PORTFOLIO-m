import { research } from "@/lib/content/research"
import type { Locale } from "@/lib/i18n/config"
import { cn } from "@/lib/utils"

/** Autores y asesor, cada uno con su ORCID enlazado. */
export function ResearchPeople({ locale, compact }: { locale: Locale; compact?: boolean }) {
  return (
    <ul className={cn("grid", compact ? "gap-3 text-sm" : "gap-px overflow-hidden rounded-md border bg-border md:grid-cols-3")}>
      {research.people.map((p) => (
        <li key={p.orcid} className={cn(!compact && "space-y-1 bg-pane p-5")}>
          <p className={cn("text-pretty leading-snug", !compact && "font-semibold tracking-tight")}>{p.displayName?.[locale] ?? p.name}</p>
          <p className="text-sm text-muted-foreground">{p.role[locale]}</p>
          <a
            href={`https://orcid.org/${p.orcid}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`ORCID ${p.name}: ${p.orcid}`}
            className="inline-block py-1 font-mono text-xs text-primary hover:underline"
          >
            ORCID {p.orcid}
          </a>
        </li>
      ))}
    </ul>
  )
}
