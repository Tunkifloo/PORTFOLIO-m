import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { isLocale, type Locale } from "@/lib/i18n/config"
import { getDictionary, href } from "@/lib/i18n/dictionary"
import { services } from "@/lib/content/services"
import { getProject } from "@/lib/content/projects"
import { profile } from "@/lib/content/profile"
import { Session } from "@/components/site/session"
import { IdeaPrompt } from "@/components/site/idea-prompt"

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const d = getDictionary(locale)
  return {
    title: d.meta.services,
    description: d.services.lead,
    alternates: { canonical: `/${locale}/services`, languages: { es: "/es/services", en: "/en/services" } },
  }
}

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params
  if (!isLocale(raw)) notFound()
  const locale: Locale = raw
  const d = getDictionary(locale)

  return (
    <div className="container space-y-24 py-12 md:py-16">
      <Session command={d.services.command} immediate markSeen headingLevel="p" path={`~/${d.nav.services}`} className="space-y-10">
        <div data-reveal className="space-y-4">
          <h1 className="font-mono text-4xl font-medium leading-[0.95] tracking-[-0.04em] md:text-6xl">{d.meta.services}</h1>
          <p className="max-w-[64ch] text-pretty text-lg leading-relaxed text-muted-foreground">{d.services.lead}</p>
        </div>

        {/* índice rápido, como la línea SYNOPSIS de un man */}
        <nav data-reveal aria-label={d.meta.services} className="flex flex-wrap gap-2 font-mono text-sm">
          {services.map((sv) => (
            <a key={sv.cmd.en} href={`#${sv.cmd.en}`} className="rounded border px-3 py-1.5 text-muted-foreground transition-colors hover:border-primary/60 hover:text-primary">
              {sv.cmd[locale]}
            </a>
          ))}
        </nav>

        <ol className="pane divide-y overflow-hidden">
          {services.map((sv) => {
            const proof = sv.proof
            const proofProject = proof && "slug" in proof ? getProject(proof.slug) : undefined
            return (
              <li key={sv.cmd.en} id={sv.cmd.en} data-reveal className="scroll-mt-28 grid gap-x-10 gap-y-5 p-5 md:p-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
                <div className="space-y-3">
                  <h2 className="text-2xl font-semibold leading-tight tracking-tight text-balance">{sv.title[locale]}</h2>
                  <p className="font-mono text-sm text-primary">$ acisneros {sv.cmd[locale]}</p>
                  <p className="max-w-[56ch] text-pretty leading-relaxed text-muted-foreground">{sv.description[locale]}</p>
                  {proofProject && (
                    <Link
                      href={href(`/projects/${proofProject.slug}`, locale)}
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground hover:text-primary"
                    >
                      {d.services.proof}: {proofProject.title[locale]} <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                    </Link>
                  )}
                  {proof && "href" in proof && (
                    <a href={proof.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground hover:text-primary">
                      {d.services.proof}: {proof.label} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                    </a>
                  )}
                </div>
                <div className="space-y-4">
                  <div>
                    <h3 className="mb-2 font-mono text-xs text-comment">## {d.services.includes}</h3>
                    <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
                      {sv.includes[locale].map((item) => (
                        <li key={item} className="flex gap-2.5 text-[0.95rem] leading-relaxed text-foreground/90">
                          <span aria-hidden className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-success" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <ul className="flex flex-wrap gap-1.5" aria-label={d.services.stack}>
                    {sv.stack.map((s) => (
                      <li key={s} className="flag">
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            )
          })}
        </ol>
      </Session>

      <Session command={d.services.process} className="space-y-6">
        <h2 data-reveal className="text-3xl font-semibold tracking-tight md:text-4xl">{d.services.processTitle}</h2>
        <ol className="grid gap-px overflow-hidden rounded-md border bg-border md:grid-cols-4">
          {d.services.steps.map(([title, body], i) => (
            <li key={title} data-reveal className="space-y-2 bg-pane p-5 md:p-6">
              <p className="font-mono text-xs text-primary tabular">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
              <p className="text-pretty text-[0.95rem] leading-relaxed text-muted-foreground">{body}</p>
            </li>
          ))}
        </ol>
      </Session>

      <Session command={d.home.contact} id="contact" className="space-y-5">
        <p data-reveal className="max-w-3xl text-balance text-3xl font-semibold leading-tight tracking-tight md:text-[2.75rem]">
          {d.home.contactLead}
        </p>
        <p data-reveal className="text-muted-foreground">{d.services.cta}</p>
        <div data-reveal className="max-w-3xl">
          <IdeaPrompt
            email={profile.email}
            phrases={d.home.ideaPhrases}
            label={d.home.ideaLabel}
            hint={d.home.ideaHint}
            send={d.home.ideaSend}
            subject={d.home.ideaSubject}
            fallback={d.home.ideaFallback}
          />
        </div>
      </Session>
    </div>
  )
}
