import Image from "next/image"
import type { Project } from "@/lib/content/types"
import type { Locale } from "@/lib/i18n/config"
import { TerminalCover } from "./terminal-cover"
import { cn } from "@/lib/utils"

/** Captura real enmarcada en una ventana, o mini terminal si el proyecto no tiene interfaz. */
export function ProjectCover({
  project,
  locale,
  className,
  priority,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  compact,
  imageRatio,
}: {
  project: Project
  locale: Locale
  className?: string
  priority?: boolean
  sizes?: string
  compact?: boolean
  /** Proporción del área de la imagen (sin la barra de título), para no recortar la captura. */
  imageRatio?: string
}) {
  const { cover } = project
  if (cover.type === "terminal") {
    return (
      <div className={cn("overflow-hidden", className)}>
        <TerminalCover cover={cover} compact={compact} />
      </div>
    )
  }
  const host = project.links.find((l) => l.kind === "site")?.href.replace(/^https?:\/\/(www\.)?/, "")
  return (
    <div className={cn("flex flex-col overflow-hidden bg-pane", className)}>
      <div className="flex items-center gap-2 border-b px-3 py-1.5 font-mono text-[11px] text-comment">
        <span className="truncate">{host ?? project.slug}</span>
        <span className="h-px flex-1 bg-border" />
      </div>
      <div className={cn("relative min-h-0", imageRatio ?? "flex-1")}>
        <Image
          src={cover.src}
          alt={cover.alt[locale]}
          fill
          sizes={sizes}
          priority={priority}
          className={cn("object-top", cover.fit === "contain" ? "object-contain" : "object-cover")}
        />
      </div>
    </div>
  )
}
