import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { isLocale, type Locale } from "@/lib/i18n/config"
import { getDictionary } from "@/lib/i18n/dictionary"
import { projects } from "@/lib/content/projects"
import { Session } from "@/components/site/session"
import { ProjectList } from "@/components/site/project-list"

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const d = getDictionary(locale)
  return {
    title: d.meta.projects,
    description: d.projects.lead,
    alternates: { canonical: `/${locale}/projects`, languages: { es: "/es/projects", en: "/en/projects" } },
  }
}

export default async function ProjectsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params
  if (!isLocale(raw)) notFound()
  const locale: Locale = raw
  const d = getDictionary(locale)

  return (
    <div className="container py-12 md:py-16">
      <Session command={d.projects.command} immediate markSeen headingLevel="p" path={`~/${d.nav.projects}`} className="space-y-8">
        <div data-reveal className="space-y-3">
          <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">{d.meta.projects}</h1>
          <p className="max-w-[62ch] text-pretty text-lg leading-relaxed text-muted-foreground">{d.projects.lead}</p>
        </div>
        <ProjectList projects={projects} locale={locale} dict={d} />
      </Session>
    </div>
  )
}
