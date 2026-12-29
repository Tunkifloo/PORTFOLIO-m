import { research } from "@/lib/content/research"
import type { Locale } from "@/lib/i18n/config"

/** Tesis y artículo, con su estado real. */
export function ResearchOutputs({ locale }: { locale: Locale }) {
  return (
    <ul className="divide-y">
      {research.outputs.map((o) => (
        <li key={o.id} className="grid gap-x-8 gap-y-2 p-5 md:grid-cols-[7rem_minmax(0,1fr)_auto] md:p-6">
          <p className="font-mono text-sm text-primary">{o.type[locale]}</p>
          <div className="min-w-0 space-y-1.5">
            <h3 lang={o.id === "article" ? "en" : undefined} className="text-pretty text-lg font-semibold leading-snug tracking-tight">
              {o.title[locale]}
            </h3>
            <p className="text-sm text-muted-foreground">
              {o.authors.map((a, i) => (
                <span key={a.orcid}>
                  {i > 0 && ", "}
                  <a href={`https://orcid.org/${a.orcid}`} target="_blank" rel="noopener noreferrer" title={`ORCID ${a.orcid}`} className="underline decoration-border hover:text-primary hover:decoration-primary">
                    {a.name}
                  </a>
                </span>
              ))}
            </p>
            <p className="text-sm text-muted-foreground">{o.detail[locale]}</p>
          </div>
          <p className="flex items-center gap-2 self-start font-mono text-xs text-foreground/90">
            <span aria-hidden className={`h-2 w-2 shrink-0 rounded-full ${o.done ? "bg-success" : "bg-primary"}`} />
            {o.status[locale]}
          </p>
        </li>
      ))}
    </ul>
  )
}
