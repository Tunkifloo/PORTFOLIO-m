import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { notFound, permanentRedirect } from "next/navigation"
import { ArrowLeft, ArrowRight, ExternalLink, Github } from "lucide-react"
import { isLocale, locales, type Locale } from "@/lib/i18n/config"
import { formatPeriod, getDictionary, href } from "@/lib/i18n/dictionary"
import { getProject, projectRedirects, projects } from "@/lib/content/projects"
import { research } from "@/lib/content/research"
import { ResearchPeople } from "@/components/site/research-people"
import { VideoEmbed } from "@/components/site/video-embed"
import { Session } from "@/components/site/session"
import { ProjectCover } from "@/components/site/project-cover"
import { ArchDiagram } from "@/components/site/arch-diagram"
import { cn } from "@/lib/utils"

type Params = Promise<{ locale: string; slug: string }>

export function generateStaticParams() {
  return locales.flatMap((locale) => projects.map((p) => ({ locale, slug: p.slug })))
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params
  const p = getProject(slug)
  if (!isLocale(locale) || !p) return {}
  return {
    title: p.title[locale],
    description: p.summary[locale],
    alternates: { canonical: `/${locale}/projects/${slug}`, languages: { es: `/es/projects/${slug}`, en: `/en/projects/${slug}` } },
    openGraph: p.cover.type === "image" ? { images: [{ url: p.cover.src }] } : undefined,
  }
}

export default async function ProjectPage({ params }: { params: Params }) {
  const { locale: raw, slug } = await params
  if (!isLocale(raw)) notFound()
  const locale: Locale = raw
  if (projectRedirects[slug]) permanentRedirect(href(`/projects/${projectRedirects[slug]}`, locale))
  const project = getProject(slug)
  if (!project) notFound()
  const d = getDictionary(locale)

  const index = projects.findIndex((p) => p.slug === slug)
  const prev = projects[index - 1]
  const next = projects[index + 1]

  return (
    <article className="container py-10 md:py-14">
      <Link href={href("/projects", locale)} className="inline-flex items-center gap-2 font-mono text-sm text-muted-foreground hover:text-primary transition-colors">
        <ArrowLeft className="h-4 w-4" aria-hidden /> {d.projects.back}
      </Link>

      <Session command={`cat ${slug}/${d.projects.overview}`} immediate markSeen headingLevel="p" path={`~/${d.nav.projects}`} className="mt-8 space-y-10">
        <header className="space-y-5">
          <div className="flex items-start gap-4">
            {project.logo && <Image src={project.logo} alt="" width={44} height={44} className="mt-1.5 h-11 w-11 shrink-0" />}
            <h1 className="max-w-4xl text-balance text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">{project.title[locale]}</h1>
          </div>
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted-foreground">
            <span className={cn("flag", project.kind === "production" && "border-primary/50 text-primary")}>{d.kind[project.kind]}</span>
            <span className="flag">--{d.category[project.category]}</span>
            <span className="tabular">{formatPeriod(project.period, locale)}</span>
          </div>
          <p className="max-w-[62ch] text-pretty text-xl leading-relaxed text-muted-foreground">{project.summary[locale]}</p>
          {project.links.length > 0 && (
            <div className="flex flex-wrap gap-3 pt-1">
              {project.links.map((l, i) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn("cmd", i === 0 && "cmd-primary")}
                >
                  {l.kind === "repo" ? <Github className="h-4 w-4" aria-hidden /> : <ExternalLink className="h-4 w-4" aria-hidden />}
                  {l.label[locale]}
                </a>
              ))}
            </div>
          )}
        </header>

        <div data-reveal className="pane overflow-hidden">
          <ProjectCover
            project={project}
            locale={locale}
            priority
            sizes="(min-width: 1280px) 1216px, 100vw"
            imageRatio={project.slug === "synapseops" ? "aspect-video" : "aspect-[16/10]"}
            className={project.cover.type === "image" ? undefined : "aspect-[16/7]"}
          />
        </div>

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div className="space-y-12">
            <section data-reveal className="space-y-4">
              <h2 className="font-mono text-sm text-primary">## {d.projects.overview}</h2>
              <div className="max-w-[68ch] space-y-4 text-pretty text-[1.05rem] leading-[1.75] text-foreground/90">
                {project.overview[locale].map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </section>

            {project.videos && (
              <section data-reveal className="space-y-4">
                <h2 className="font-mono text-sm text-primary">## {d.projects.videos}</h2>
                <div className="grid gap-5 sm:grid-cols-2">
                  {project.videos.map((v) => (
                    <VideoEmbed key={v.youtubeId} youtubeId={v.youtubeId} title={v.title[locale]} duration={v.duration} poster={v.poster} labels={{ play: d.projects.play, external: d.projects.openYoutube, close: d.about.close }} />
                  ))}
                </div>
              </section>
            )}

            {project.shots && (
              <section data-reveal className="space-y-4">
                <h2 className="font-mono text-sm text-primary">## {d.projects.screens}</h2>
                {project.shots.map((s) => (
                  <figure key={s.src} className="pane overflow-hidden">
                    <Image src={s.src} alt={s.alt[locale]} width={s.width} height={s.height} sizes="(min-width: 1024px) 60vw, 100vw" className="h-auto w-full" />
                    <figcaption className="border-t px-4 py-3 text-sm text-muted-foreground">{s.caption[locale]}</figcaption>
                  </figure>
                ))}
              </section>
            )}

            {project.architecture && (
              <section data-reveal className="space-y-4">
                <h2 className="font-mono text-sm text-primary">## {d.projects.architecture}</h2>
                <div className="pane overflow-x-auto p-5 md:p-8">
                  <ArchDiagram arch={project.architecture} locale={locale} title={`${d.projects.architecture}: ${project.title[locale]}`} />
                </div>
              </section>
            )}

            <section data-reveal className="space-y-4">
              <h2 className="font-mono text-sm text-primary">## {d.projects.highlights}</h2>
              <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {project.highlights[locale].map((h) => (
                  <li key={h} className="flex gap-3 leading-relaxed">
                    <span aria-hidden className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-success" />
                    {h}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside data-reveal className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <div className="pane">
              <div className="pane-title">{d.projects.role}</div>
              <p className="p-4 leading-relaxed text-foreground/90">{project.role[locale]}</p>
            </div>
            {project.facts && (
              <div className="pane">
                <div className="pane-title">{d.projects.facts}</div>
                <dl className="divide-y">
                  {project.facts.map((f) => (
                    <div key={f.label.en} className="flex items-baseline justify-between gap-4 px-4 py-3">
                      <dt className="text-sm text-muted-foreground">{f.label[locale]}</dt>
                      <dd className="font-mono text-lg text-primary tabular">{f.value}</dd>
                    </div>
                  ))}
                </dl>
                {project.factsNote && <p className="border-t px-4 py-3 text-xs leading-relaxed text-muted-foreground">{project.factsNote[locale]}</p>}
              </div>
            )}
            {research.projectSlug === project.slug && (
              <div className="pane">
                <div className="pane-title">{d.projects.research}</div>
                <ul className="space-y-3 p-4 text-sm leading-relaxed text-foreground/90">
                  {research.outputs.map((o) => (
                    <li key={o.id}>
                      <span className="font-mono text-primary">{o.type[locale]}</span> · {o.status[locale]}
                      <span className="block text-muted-foreground">{o.detail[locale]}</span>
                    </li>
                  ))}
                </ul>
                <div className="border-t p-4">
                  <ResearchPeople locale={locale} compact />
                </div>
                <Link href={href("/research", locale)} className="flex items-center gap-2 border-t px-4 py-3 font-mono text-xs text-primary hover:underline">
                  {d.projects.researchLink} <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden />
                </Link>
              </div>
            )}
            <div className="pane">
              <div className="pane-title">{d.projects.stack}</div>
              <ul className="flex flex-wrap gap-1.5 p-4">
                {project.stack.map((s) => (
                  <li key={s} className="flag">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </Session>

      <nav aria-label={d.meta.projects} className="mt-20 grid gap-4 border-t pt-8 sm:grid-cols-2">
        {prev ? (
          <Link href={href(`/projects/${prev.slug}`, locale)} className="group space-y-1">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden /> {d.projects.prev}
            </span>
            <span className="block text-lg font-semibold tracking-tight group-hover:text-primary transition-colors">{prev.title[locale]}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={href(`/projects/${next.slug}`, locale)} className="group space-y-1 sm:text-right">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground sm:justify-end">
              {d.projects.next} <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </span>
            <span className="block text-lg font-semibold tracking-tight group-hover:text-primary transition-colors">{next.title[locale]}</span>
          </Link>
        )}
      </nav>
    </article>
  )
}
