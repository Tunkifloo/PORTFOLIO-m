import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight } from "lucide-react"
import { isLocale, type Locale } from "@/lib/i18n/config"
import { getDictionary, href } from "@/lib/i18n/dictionary"
import { research } from "@/lib/content/research"
import { getProject } from "@/lib/content/projects"
import { Session } from "@/components/site/session"
import { BeforeAfter } from "@/components/site/before-after"
import { ResearchOutputs } from "@/components/site/research-outputs"
import { ResearchPeople } from "@/components/site/research-people"
import { ResearchPaper } from "@/components/site/research-paper"
import { VideoEmbed } from "@/components/site/video-embed"

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  return {
    title: getDictionary(locale).meta.research,
    description: research.summary[locale],
    alternates: { canonical: `/${locale}/research`, languages: { es: "/es/research", en: "/en/research" } },
  }
}

export default async function ResearchPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params
  if (!isLocale(raw)) notFound()
  const locale: Locale = raw
  const d = getDictionary(locale)
  const video = getProject(research.projectSlug)?.videos?.[0]

  return (
    <div className="container space-y-24 py-12 md:py-16">
      <Session command={d.research.command} immediate markSeen headingLevel="p" path={`~/${d.nav.research}`} className="space-y-10">
        <header className="space-y-5">
          <h1 className="max-w-4xl text-balance text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">{research.title[locale]}</h1>
          <p className="max-w-[64ch] text-pretty text-lg leading-relaxed text-muted-foreground">{research.summary[locale]}</p>
          <Link href={href(`/projects/${research.projectSlug}`, locale)} className="cmd cmd-primary">
            {d.research.seeSoftware} <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </header>
        <div data-reveal className="pane overflow-hidden">
          <ResearchOutputs locale={locale} />
        </div>
        <section data-reveal className="space-y-4">
          <h2 className="text-xl font-semibold tracking-tight">{d.research.peopleTitle}</h2>
          <ResearchPeople locale={locale} />
        </section>
      </Session>

      <Session command={d.research.paperCommand} className="space-y-6">
        <ResearchPaper locale={locale} />
      </Session>

      <Session command={d.research.resultsCommand} className="space-y-6">
        <h2 data-reveal className="text-3xl font-semibold tracking-tight md:text-4xl">{d.research.resultsTitle}</h2>
        <div data-reveal className="grid items-start gap-5 lg:grid-cols-2">
          <BeforeAfter result={research.results[0]} locale={locale} labels={d.research} />
          <div className="space-y-5">
            <BeforeAfter result={research.results[1]} locale={locale} labels={d.research} />
            <p className="text-sm text-muted-foreground">{research.resultsNote[locale]}</p>
            <section className="space-y-4 pt-3">
              <h3 className="text-xl font-semibold tracking-tight">{d.research.limitsTitle}</h3>
              <ul className="max-w-[72ch] space-y-2.5">
                {research.limits[locale].map((l) => (
                  <li key={l} className="flex gap-3 text-pretty leading-relaxed text-foreground/90">
                    <span aria-hidden className="mt-[0.65em] h-1 w-2.5 shrink-0 bg-comment" />
                    {l}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </Session>

      <Session command={d.research.methodCommand} className="space-y-6">
        <h2 data-reveal className="text-3xl font-semibold tracking-tight md:text-4xl">{d.research.methodTitle}</h2>
        <dl data-reveal className="pane divide-y overflow-hidden">
          {research.method[locale].map(([k, v]) => (
            <div key={k} className="grid gap-x-8 gap-y-1 px-5 py-3.5 md:grid-cols-[11rem_minmax(0,1fr)] md:px-6">
              <dt className="font-mono text-sm text-primary">{k}</dt>
              <dd className="text-pretty leading-relaxed text-foreground/90">{v}</dd>
            </div>
          ))}
        </dl>
        <section data-reveal className="space-y-5 pt-6">
          <h3 className="text-balance text-xl font-semibold tracking-tight md:text-2xl">{d.research.validityTitle}</h3>
          <p className="max-w-[72ch] text-pretty leading-relaxed text-muted-foreground">{research.validity.intro[locale]}</p>
          <div className="grid items-start gap-5 lg:grid-cols-2">
            {research.validity.instruments.map((it) => (
              <div key={it.name.en} className="pane">
                <div className="border-b px-5 py-4">
                  <h4 className="font-semibold tracking-tight">{it.name[locale]}</h4>
                  <p className="text-sm text-muted-foreground">{it.detail[locale]}</p>
                </div>
                <dl className="divide-y">
                  {it.rows.map((r) => (
                    <div key={r.label.en} className="flex items-baseline justify-between gap-4 px-5 py-3">
                      <dt className="text-sm text-muted-foreground">{r.label[locale]}</dt>
                      <dd className="shrink-0 font-mono text-sm text-foreground tabular">{r.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
          <p className="max-w-[72ch] text-pretty text-sm leading-relaxed text-muted-foreground">{research.validity.note[locale]}</p>
        </section>
      </Session>

      <Session command={d.research.contributionCommand} className="space-y-6">
        <h2 data-reveal className="text-3xl font-semibold tracking-tight md:text-4xl">{d.research.contributionTitle}</h2>
        <div data-reveal className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-8">
            {research.contributions.map((c) => (
              <section key={c.title.en} className="space-y-2">
                <h3 className="text-xl font-semibold tracking-tight">{c.title[locale]}</h3>
                <p className="max-w-[60ch] text-pretty leading-relaxed text-muted-foreground">{c.body[locale]}</p>
              </section>
            ))}
          </div>
          {video && <VideoEmbed youtubeId={video.youtubeId} title={video.title[locale]} duration={video.duration} poster={video.poster} labels={{ play: d.projects.play, external: d.projects.openYoutube, close: d.about.close }} />}
        </div>
      </Session>
    </div>
  )
}
