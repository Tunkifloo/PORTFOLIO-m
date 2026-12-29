import type { L } from "@/lib/i18n/config"

export type ProjectCategory = "ai" | "web" | "mobile" | "cloud"
/** Contexto del proyecto: separa lo que es trabajo de lo que es académico o personal. */
export type ProjectKind = "production" | "freelance" | "research" | "academic" | "personal"

export type Period = { start: string; end?: string } // "2025-06"; end ausente = actualidad

export type ProjectLink = { label: L; href: string; kind: "demo" | "repo" | "site" }

export type ProjectCover =
  | { type: "image"; src: string; alt: L; fit?: "cover" | "contain" }
  | { type: "terminal"; title: string; lines: { prompt?: boolean; text: string; tone?: "ok" | "muted" }[] }

export type ProjectVideo = { youtubeId: string; title: L; duration: string; poster: string }
export type ProjectShot = { src: string; width: number; height: number; alt: L; caption: L }

export type ArchNode = { id: string; label: string | L; group: "client" | "service" | "data" | "external" }
export type Architecture = { nodes: ArchNode[]; edges: [string, string][] }

export type Project = {
  slug: string
  /** Orden en la portada (1, 2). Sin valor = no destacado. */
  featured?: number
  kind: ProjectKind
  category: ProjectCategory
  period: Period
  title: L
  summary: L
  role: L
  overview: L<string[]>
  highlights: L<string[]>
  stack: string[]
  links: ProjectLink[]
  cover: ProjectCover
  logo?: string
  videos?: ProjectVideo[]
  shots?: ProjectShot[]
  architecture?: Architecture
  /** Cifras que se pueden respaldar (repo, reporte, URL). */
  facts?: { label: L; value: string }[]
  factsNote?: L
}

export type Experience = {
  id: string
  role: L
  company: string
  companyUrl?: string
  employment: L
  location: L
  period: Period
  summary: L
  highlights: L<string[]>
  stack: string[]
  links?: ProjectLink[]
}

export type Certification = {
  id: string
  title: L
  issuer: L
  date: L
  hours: number
  grade: string
  credentialId: string
  verifyUrl: string
  pdfPath: string
  logoPath: string
  topics: L<string[]>
}
