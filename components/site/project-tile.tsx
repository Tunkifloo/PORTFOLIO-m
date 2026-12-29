import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import type { Project } from "@/lib/content/types"
import type { Locale } from "@/lib/i18n/config"
import { href, periodYear, type Dictionary } from "@/lib/i18n/dictionary"
import { ProjectCover } from "./project-cover"
import { cn } from "@/lib/utils"

/** Proyecto destacado: portada + metadatos como salida de `ls`. */
export function ProjectTile({
  project,
  locale,
  dict,
  size = "md",
  priority,
  className,
}: {
  project: Project
  locale: Locale
  dict: Dictionary
  size?: "lg" | "md"
  priority?: boolean
  className?: string
}) {
  return (
    <Link
      href={href(`/projects/${project.slug}`, locale)}
      data-reveal
      className={cn("group flex flex-col rounded-md border bg-pane transition-colors duration-300 hover:border-primary/50", className)}
    >
      <ProjectCover
        project={project}
        locale={locale}
        priority={priority}
        compact={size === "md"}
        sizes={size === "lg" ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 40vw, 100vw"}
        className={cn("rounded-t-md border-b", size === "lg" ? "aspect-[16/10] sm:aspect-[16/9]" : "aspect-[16/7]")}
      />
      <div className={cn("flex flex-1 flex-col gap-3", size === "lg" ? "p-5 md:p-6" : "p-4 md:p-5")}>
        <h3 className={cn("font-sans font-semibold tracking-tight text-balance", size === "lg" ? "text-2xl md:text-[1.75rem]" : "text-lg md:text-xl")}>
          {project.title[locale]}
        </h3>
        <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
          <span className={cn("flag", project.kind === "production" && "border-primary/50 text-primary")}>{dict.kind[project.kind]}</span>
          <span className="tabular">{periodYear(project.period)}</span>
          <ArrowUpRight
            className="ml-auto h-4 w-4 text-comment transition-transform duration-300 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
            aria-hidden
          />
        </div>
        <p className="text-pretty text-[0.95rem] leading-relaxed text-muted-foreground">{project.summary[locale]}</p>
        {size === "lg" && (
          <ul className="space-y-1.5 pt-1">
            {project.highlights[locale].slice(0, 3).map((h) => (
              <li key={h} className="flex gap-2.5 text-sm leading-relaxed text-foreground/85">
                <span aria-hidden className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-success" />
                {h}
              </li>
            ))}
          </ul>
        )}
        <ul className="mt-auto flex flex-wrap gap-1.5 pt-1" aria-label="Stack">
          {project.stack.slice(0, size === "lg" ? 7 : 4).map((s) => (
            <li key={s} className="flag">
              {s}
            </li>
          ))}
        </ul>
      </div>
    </Link>
  )
}
