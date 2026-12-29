import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, FileDown, Github, Instagram, Linkedin, Mail, ShieldCheck } from "lucide-react"
import { isLocale, type Locale } from "@/lib/i18n/config"
import { formatPeriod, getDictionary, href } from "@/lib/i18n/dictionary"
import { profile, skills } from "@/lib/content/profile"
import { featuredProjects } from "@/lib/content/projects"
import { experience } from "@/lib/content/experience"
import { certifications } from "@/lib/content/certifications"
import { research } from "@/lib/content/research"
import { services } from "@/lib/content/services"
import { IdeaPrompt } from "@/components/site/idea-prompt"
import { Session } from "@/components/site/session"
import { CertViewer } from "@/components/site/cert-viewer"
import { ProjectTile } from "@/components/site/project-tile"
import { ResearchOutputs } from "@/components/site/research-outputs"
import { CopyEmail } from "@/components/site/copy-email"
import { notFound } from "next/navigation"

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params
  if (!isLocale(raw)) notFound()
  const locale: Locale = raw
  const d = getDictionary(locale)

  const stackOf = (en: string) => skills.find((s) => s.group.en === en)?.items.join(" · ") ?? ""
  const facts: [string, string][] = [
    [locale === "es" ? "lenguajes" : "languages", stackOf("Languages")],
    ["frameworks", stackOf("Frameworks")],
    [locale === "es" ? "datos" : "data", stackOf("Data and infrastructure")],
    [locale === "es" ? "ia" : "ai", stackOf("AI and automation")],
    [locale === "es" ? "también" : "also", stackOf("Also worked with")],
    [locale === "es" ? "enfoque" : "focus", locale === "es" ? "arquitectura · IA aplicada" : "architecture · applied AI"],
    [locale === "es" ? "idiomas" : "langs", "es · en (B2)"],
  ]
  const title = profile.title[locale].replace("Full Stack", "Full\u00A0Stack")

  return (
    <div className="container">
      {/* whoami: una sola sesión a todo el ancho */}
      <div className="pt-6 md:pt-10">
        <div className="pane">
          <div className="pane-title">zsh · {profile.handle}</div>
          <Session
            command="whoami"
            immediate
            markSeen
            headingLevel="p"
            className="flex flex-col justify-center gap-9 p-5 sm:p-8 md:min-h-[min(calc(100svh-15rem),40rem)] md:p-12"
          >
            <div className="grid items-end gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,25rem)]">
              <div className="space-y-6">
                <h1 className="font-mono text-[clamp(2.5rem,7.2vw,5.75rem)] font-medium leading-[0.95] tracking-[-0.04em]">
                  {profile.name.split(" ")[0]}
                  <br />
                  <span className="text-primary">{profile.name.split(" ").slice(1).join(" ")}</span>
                </h1>
                <p className="max-w-2xl text-balance text-xl leading-snug md:text-2xl">
                  {title} <span className="text-muted-foreground">{profile.tagline[locale]}.</span>
                </p>
                <p className="flex items-start gap-2.5 font-mono text-sm text-muted-foreground">
                  <span aria-hidden className="mt-[0.45em] h-2 w-2 shrink-0 rounded-full bg-success" />
                  <span>
                    {profile.current[locale]} · {profile.location[locale]}
                  </span>
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <a href={profile.cv[locale]} download className="cmd cmd-primary">
                    <FileDown className="h-4 w-4" aria-hidden />
                    {d.hero.downloadCv}
                  </a>
                  <Link href={href("/projects", locale)} className="cmd">
                    {d.hero.seeProjects}
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                  <a href={`mailto:${profile.email}`} className="cmd">
                    <Mail className="h-4 w-4" aria-hidden />
                    {d.hero.contact}
                  </a>
                </div>
              </div>

              <aside data-reveal className="hidden overflow-hidden rounded-md border bg-background/60 lg:block" aria-label="neofetch">
                <div className="pane-title">neofetch</div>
                <div className="flex gap-4 p-4">
                  <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded border">
                    <Image src={profile.photo.avatar} alt={locale === "es" ? "Foto de Adrián Cisneros" : "Photo of Adrián Cisneros"} fill sizes="80px" className="object-cover object-top" priority />
                  </div>
                  <dl className="min-w-0 space-y-1 font-mono text-[12.5px] leading-relaxed">
                    {facts.map(([k, v]) => (
                      <div key={k} className="flex gap-2">
                        <dt className="w-[4.75rem] shrink-0 text-primary">{k}</dt>
                        <dd className="min-w-0 text-foreground/90">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </aside>
            </div>
          </Session>
        </div>
      </div>

      {/* servicios */}
      <Session command={d.home.services} className="space-y-6 pb-8 pt-12">
        <div data-reveal className="pane overflow-hidden">
          <div className="pane-title">--help</div>
          <p className="border-b px-5 py-4 font-mono text-sm text-muted-foreground md:px-6">{d.home.servicesUsage}</p>
          <dl className="divide-y">
            {services.map((sv) => {
              const proof = sv.proof
              return (
                <div key={sv.cmd.en} className="grid gap-x-8 gap-y-1 px-5 py-3 md:grid-cols-[11rem_minmax(0,1fr)_auto] md:items-baseline md:px-6">
                  <dt className="font-mono text-sm text-primary">{sv.cmd[locale]}</dt>
                  <dd className="min-w-0 font-semibold tracking-tight">{sv.title[locale]}</dd>
                  <dd className="font-mono text-xs">
                    {proof && "slug" in proof && (
                      <Link href={href(`/projects/${proof.slug}`, locale)} className="inline-flex items-center gap-1 text-muted-foreground hover:text-primary">
                        {d.home.servicesProof} <ArrowRight className="h-3 w-3" aria-hidden />
                      </Link>
                    )}
                    {proof && "href" in proof && (
                      <a href={proof.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-muted-foreground hover:text-primary">
                        {proof.label} <ArrowUpRight className="h-3 w-3" aria-hidden />
                      </a>
                    )}
                  </dd>
                </div>
              )
            })}
          </dl>
          <div className="flex flex-wrap gap-x-8 gap-y-2 border-t px-5 py-4 md:px-6">
            <Link href={href("/services", locale)} className="inline-flex items-center gap-2 font-mono text-sm text-primary hover:underline">
              $ man acisneros · {d.home.servicesAll} <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <a href="#contact" className="inline-flex items-center gap-2 font-mono text-sm text-muted-foreground hover:text-primary">
              $ {d.home.servicesCta} <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
        </div>
      </Session>

      {/* destacados */}
      <Session command={d.home.featured} className="space-y-6 py-16">
        <div className="grid gap-5 lg:grid-cols-2">
          {featuredProjects.map((p) => (
            <ProjectTile key={p.slug} project={p} locale={locale} dict={d} size="lg" />
          ))}
        </div>
        <Link data-reveal href={href("/projects", locale)} className="inline-flex items-center gap-2 font-mono text-sm text-primary hover:underline">
          {d.home.allProjects} <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </Session>

      {/* investigación */}
      <Session command={d.home.research} className="space-y-6 py-16">
        <div data-reveal className="space-y-3">
          <h3 className="max-w-3xl text-balance text-3xl font-semibold leading-tight tracking-tight md:text-4xl">{research.title[locale]}</h3>
          <p className="max-w-[68ch] text-pretty leading-relaxed text-muted-foreground">{research.summary[locale]}</p>
        </div>
        <div data-reveal className="pane overflow-hidden">
          <ResearchOutputs locale={locale} />
        </div>
        <Link data-reveal href={href("/research", locale)} className="inline-flex items-center gap-2 font-mono text-sm text-primary hover:underline">
          {d.home.researchMore} <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </Session>

      {/* experiencia */}
      <Session command={d.home.experience} className="space-y-6 py-16">
        <ol className="pane divide-y overflow-hidden">
          {experience.map((e, i) => (
            <li key={e.id} data-reveal className="grid gap-x-8 gap-y-2 p-5 md:grid-cols-[13rem_minmax(0,1fr)] md:p-6">
              <div className="font-mono text-xs text-muted-foreground tabular">
                <span aria-hidden className={`mr-2 inline-block h-1.5 w-1.5 -translate-y-px rounded-full ${i === 0 ? "bg-primary" : "bg-comment"}`} />
                {formatPeriod(e.period, locale)}
                <div className="mt-1 pl-4 text-comment">{e.employment[locale]}</div>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-lg font-semibold tracking-tight">
                  {e.role[locale]} <span className="font-normal text-muted-foreground">· {e.company}</span>
                </h3>
                <p className="max-w-[68ch] text-pretty leading-relaxed text-muted-foreground">{e.summary[locale]}</p>
              </div>
            </li>
          ))}
        </ol>
        <Link data-reveal href={href("/about", locale)} className="inline-flex items-center gap-2 font-mono text-sm text-primary hover:underline">
          {d.home.fullHistory} <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </Session>

      {/* certificaciones */}
      <Session command={d.home.certs} className="space-y-6 py-16">
        <ul className="pane divide-y overflow-hidden">
          {certifications.map((c) => (
            <li key={c.id} data-reveal className="grid gap-x-8 gap-y-2 p-5 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:p-6">
              <div className="min-w-0 space-y-1">
                <h3 className="text-lg font-semibold leading-snug tracking-tight text-balance">{c.title[locale]}</h3>
                <p className="text-sm text-muted-foreground">
                  {c.issuer[locale]} · {c.date[locale]} · <span className="font-mono tabular">{c.hours}h</span> ·{" "}
                  <span className="font-mono text-primary tabular">{c.grade}</span>
                </p>
              </div>
              <div className="flex flex-wrap gap-4 font-mono text-xs">
                <a href={c.verifyUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-primary hover:underline">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden /> {d.about.verify}
                </a>
                <CertViewer title={c.title[locale]} issuer={c.issuer[locale]} date={c.date[locale]} pdfPath={c.pdfPath} verifyUrl={c.verifyUrl} labels={{ view: d.about.pdf, external: d.about.openExternal, verify: d.about.verify, close: d.about.close, mobileHint: d.about.pdfMobile }} />
              </div>
            </li>
          ))}
        </ul>
      </Session>

      {/* contacto */}
      <Session command={d.home.contact} id="contact" className="space-y-7 py-16">
        <p data-reveal className="max-w-3xl text-balance text-3xl font-semibold leading-tight tracking-tight md:text-[2.75rem]">
          {d.home.contactLead}
        </p>
        <div data-reveal className="flex flex-wrap gap-3">
          <a href={`mailto:${profile.email}`} className="cmd cmd-primary">
            <Mail className="h-4 w-4" aria-hidden /> {profile.email}
          </a>
          <CopyEmail email={profile.email} label={d.footer.copy} copiedLabel={d.footer.copied} />
          <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className="cmd">
            <Linkedin className="h-4 w-4" aria-hidden /> LinkedIn
          </a>
          <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className="cmd">
            <Github className="h-4 w-4" aria-hidden /> GitHub
          </a>
          <a href={profile.links.instagram} target="_blank" rel="noopener noreferrer" className="cmd">
            <Instagram className="h-4 w-4" aria-hidden /> Instagram
          </a>
        </div>
        <div data-reveal className="max-w-3xl pt-6">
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
