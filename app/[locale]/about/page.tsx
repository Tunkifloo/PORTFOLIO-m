import type { Metadata } from "next"
import Image from "next/image"
import { notFound } from "next/navigation"
import { ExternalLink, FileDown, Github, Instagram, Linkedin, ShieldCheck } from "lucide-react"
import { isLocale, type Locale } from "@/lib/i18n/config"
import { formatPeriod, getDictionary } from "@/lib/i18n/dictionary"
import { education, profile } from "@/lib/content/profile"
import { experience } from "@/lib/content/experience"
import { certifications } from "@/lib/content/certifications"
import { Session } from "@/components/site/session"
import { CertViewer } from "@/components/site/cert-viewer"

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const d = getDictionary(locale)
  return {
    title: d.meta.about,
    description: profile.bio[locale][0],
    alternates: { canonical: `/${locale}/about`, languages: { es: "/es/about", en: "/en/about" } },
  }
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params
  if (!isLocale(raw)) notFound()
  const locale: Locale = raw
  const d = getDictionary(locale)

  return (
    <div className="container space-y-24 py-12 md:py-16">
      <Session command={d.about.command} immediate markSeen headingLevel="p" path={`~/${d.nav.about}`} className="space-y-8">
        <div className="grid items-start gap-10 md:grid-cols-[15rem_minmax(0,1fr)] lg:gap-14">
          <div data-reveal className="pane w-40 overflow-hidden sm:w-48 md:w-auto">
            <div className="relative aspect-[4/5]">
              <Image src={profile.photo.portrait} alt={d.about.photoAlt} fill sizes="(min-width: 768px) 240px, 100vw" className="object-cover object-top" priority />
            </div>
            <div className="border-t px-4 py-2.5 font-mono text-xs text-muted-foreground">{profile.location[locale]}</div>
          </div>
          <div className="space-y-6">
            <h1 data-reveal className="text-balance font-mono text-4xl font-medium leading-[0.95] tracking-[-0.04em] md:text-6xl">
              {profile.name}
            </h1>
            <p data-reveal className="text-xl text-primary md:text-2xl">
              {profile.title[locale]} <span className="text-muted-foreground">{profile.tagline[locale]}</span>
            </p>
            <div className="max-w-[66ch] space-y-4 text-pretty text-[1.05rem] leading-[1.75] text-foreground/90">
              {profile.bio[locale].map((p, i) => (
                <p key={i} data-reveal>
                  {p}
                </p>
              ))}
            </div>
            <div data-reveal className="flex flex-wrap gap-3 pt-2">
              <a href={profile.cv[locale]} download className="cmd cmd-primary">
                <FileDown className="h-4 w-4" aria-hidden /> {d.hero.downloadCv}
              </a>
              <a href={`mailto:${profile.email}`} className="cmd">
                {profile.email}
              </a>
              <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className="cmd" aria-label="LinkedIn">
                <Linkedin className="h-4 w-4" aria-hidden />
              </a>
              <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className="cmd" aria-label="GitHub">
                <Github className="h-4 w-4" aria-hidden />
              </a>
              <a href={profile.links.instagram} target="_blank" rel="noopener noreferrer" className="cmd" aria-label="Instagram">
                <Instagram className="h-4 w-4" aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </Session>

      <Session command={d.about.experience} className="space-y-8">
        <ol className="relative space-y-12 border-l pl-6 md:pl-10">
          {experience.map((e, i) => (
            <li key={e.id} data-reveal className="relative">
              <span
                aria-hidden
                className={`absolute -left-[calc(1.5rem+4.5px)] top-2 h-2 w-2 rounded-full ring-4 ring-background md:-left-[calc(2.5rem+4.5px)] ${i === 0 ? "bg-primary" : "bg-comment"}`}
              />
              <h2 className="text-2xl font-semibold tracking-tight">
                {e.role[locale]}{" "}
                <span className="font-normal text-muted-foreground">
                  ·{" "}
                  {e.companyUrl ? (
                    <a href={e.companyUrl} target="_blank" rel="noopener noreferrer" className="hover:text-primary underline decoration-border hover:decoration-primary">
                      {e.company}
                    </a>
                  ) : (
                    e.company
                  )}
                </span>
              </h2>
              <p className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1 font-mono text-xs text-muted-foreground">
                <span className="tabular">{formatPeriod(e.period, locale)}</span>
                <span className="text-comment">·</span>
                <span>{e.employment[locale]}</span>
                <span className="text-comment">·</span>
                <span>{e.location[locale]}</span>
              </p>
              <ul className="mt-4 max-w-[72ch] space-y-2.5">
                {e.highlights[locale].map((h) => (
                  <li key={h} className="flex gap-3 text-pretty leading-relaxed text-foreground/90">
                    <span aria-hidden className="mt-[0.65em] h-1 w-2.5 shrink-0 bg-comment" />
                    {h}
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {e.stack.map((s) => (
                  <span key={s} className="flag">
                    {s}
                  </span>
                ))}
                {e.links?.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-mono text-xs text-primary hover:underline">
                    {l.label[locale]} <ExternalLink className="h-3 w-3" aria-hidden />
                  </a>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </Session>

      <div className="grid gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
        <Session command={d.about.education} className="space-y-6">
          <ul className="pane divide-y overflow-hidden">
            {education.map((e) => (
              <li key={e.id} data-reveal className="flex gap-4 p-5">
                {e.logo && e.logoFill ? (
                  <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded border">
                    <Image src={e.logo} alt="" fill sizes="44px" className="object-cover" />
                  </div>
                ) : e.logo ? (
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded border bg-foreground/95 p-1.5">
                    <Image src={e.logo} alt="" width={32} height={32} className="h-8 w-8 object-contain" />
                  </div>
                ) : (
                  <div aria-hidden className="flex h-11 w-11 shrink-0 items-center justify-center rounded border bg-pane-raised font-mono text-[10px] text-primary">
                    {e.short}
                  </div>
                )}
                <div className="min-w-0 space-y-1.5">
                  <h2 className="text-lg font-semibold leading-snug tracking-tight text-balance">{e.degree[locale]}</h2>
                  <p className="text-muted-foreground">{e.school}</p>
                  <p className="font-mono text-xs text-muted-foreground tabular">
                    {formatPeriod(e.period, locale)} · {e.note[locale]}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <div data-reveal className="pane">
            <div className="pane-title">{d.about.languages}</div>
            <ul className="space-y-1 p-5 text-foreground/90">
              {profile.languages[locale].map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </div>
        </Session>

        <Session command={d.about.certs} className="space-y-6">
          <ul className="pane divide-y overflow-hidden">
            {certifications.map((c) => (
              <li key={c.id} data-reveal className="flex gap-4 p-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded border bg-foreground/95 p-1.5">
                  <Image src={c.logoPath} alt="" width={36} height={36} className="h-9 w-9 object-contain" />
                </div>
                <div className="min-w-0 space-y-2">
                  <h2 className="text-lg font-semibold leading-snug tracking-tight text-balance">{c.title[locale]}</h2>
                  <p className="text-sm text-muted-foreground">
                    {c.issuer[locale]} · {c.date[locale]}
                  </p>
                  <p className="font-mono text-xs text-muted-foreground tabular">
                    {c.hours} {d.about.hours} · {d.about.grade} <span className="text-primary">{c.grade}</span> · {d.about.credential} {c.credentialId}
                  </p>
                  <div className="flex flex-wrap gap-4 pt-1 font-mono text-xs">
                    <a href={c.verifyUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-primary hover:underline">
                      <ShieldCheck className="h-3.5 w-3.5" aria-hidden /> {d.about.verify}
                    </a>
                    <CertViewer title={c.title[locale]} issuer={c.issuer[locale]} date={c.date[locale]} pdfPath={c.pdfPath} verifyUrl={c.verifyUrl} labels={{ view: d.about.pdf, external: d.about.openExternal, verify: d.about.verify, close: d.about.close, mobileHint: d.about.pdfMobile }} />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Session>
      </div>
    </div>
  )
}
