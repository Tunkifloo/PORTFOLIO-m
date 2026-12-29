import { Database, ExternalLink } from "lucide-react"
import { research } from "@/lib/content/research"
import type { Locale } from "@/lib/i18n/config"
import { getDictionary } from "@/lib/i18n/dictionary"
import { CertViewer } from "./cert-viewer"

/** El artículo enviado: aviso de revisión, preguntas con su respuesta y lector del PDF. */
export function ResearchPaper({ locale }: { locale: Locale }) {
  const d = getDictionary(locale)
  const { paper } = research
  const article = research.outputs.find((o) => o.id === "article")!

  return (
    <>
      <h2 id={d.research.paperId} data-reveal className="scroll-mt-32 text-3xl font-semibold tracking-tight md:text-4xl">{d.research.paperTitle}</h2>
      <div data-reveal className="pane overflow-hidden">
        <p className="flex items-baseline gap-2.5 border-b px-5 py-3 text-sm text-primary md:px-6">
          <span aria-hidden className="h-2 w-2 shrink-0 rounded-full bg-primary" />
          {paper.notice[locale]}
        </p>
        <div className="grid lg:grid-cols-[minmax(0,1fr)_18rem]">
          <div className="space-y-6 p-5 md:p-6">
            <h3 lang="en" className="max-w-[40ch] text-pretty text-xl font-semibold leading-snug tracking-tight md:text-2xl">{article.title[locale]}</h3>
            <p className="max-w-[68ch] text-pretty leading-relaxed text-muted-foreground">{paper.abstract[locale]}</p>
            <div className="flex flex-wrap gap-3">
              {/* En pantallas chicas el PDF a dos columnas se lee mejor en el lector del teléfono. */}
              <a href={paper.pdf} target="_blank" rel="noopener noreferrer" className="cmd cmd-primary md:hidden">
                {d.research.readPaper} <ExternalLink className="h-4 w-4" aria-hidden />
              </a>
              <div className="hidden md:block">
                <CertViewer
                  title={article.title[locale]}
                  issuer={paper.facts[locale][0][1]}
                  date={paper.facts[locale][1][1]}
                  pdfPath={paper.pdf}
                  note={paper.notice[locale]}
                  toolbar
                  triggerClassName="cmd cmd-primary"
                  labels={{ view: d.research.readPaper, external: d.about.openExternal, close: d.about.close, mobileHint: d.about.pdfMobile }}
                />
              </div>
              <a href={paper.data} target="_blank" rel="noopener noreferrer" className="cmd">
                <Database className="h-4 w-4" aria-hidden /> {d.research.paperData}
              </a>
            </div>
          </div>
          <dl className="grid content-start gap-4 border-t p-5 sm:grid-cols-2 md:p-6 lg:grid-cols-1 lg:border-l lg:border-t-0">
            {paper.facts[locale].map(([k, v]) => (
              <div key={k}>
                <dt className="text-sm text-muted-foreground">{k}</dt>
                <dd className="font-mono text-sm text-foreground">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <section className="space-y-5 border-t p-5 md:p-6">
          <h3 className="text-xl font-semibold tracking-tight">{d.research.paperQuestions}</h3>
          <dl className="grid gap-x-8 gap-y-6 lg:grid-cols-3">
            {paper.questions[locale].map(([q, a]) => (
              <div key={q} className="space-y-1.5">
                <dt className="text-pretty font-semibold leading-snug">{q}</dt>
                <dd className="text-pretty leading-relaxed text-muted-foreground">{a}</dd>
              </div>
            ))}
          </dl>
        </section>
        <p className="border-t px-5 py-3 text-xs leading-relaxed text-muted-foreground md:px-6">{paper.omitted[locale]}</p>
      </div>
    </>
  )
}
