import type { research } from "@/lib/content/research"
import type { Locale } from "@/lib/i18n/config"

type Result = (typeof research.results)[number]

/** Barras antes/después. El valor va escrito junto a cada barra: la gráfica no depende del color. */
export function BeforeAfter({ result, locale, labels }: { result: Result; locale: Locale; labels: { before: string; after: string } }) {
  const width = (v: number) => `${((v - result.min) / (result.max - result.min)) * 100}%`
  const series = [
    { key: "before", label: labels.before, bar: "bg-comment" },
    { key: "after", label: labels.after, bar: "bg-primary" },
  ] as const
  return (
    <section className="pane p-5 md:p-6">
      <h3 className="text-lg font-semibold tracking-tight">{result.title[locale]}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{result.scale[locale]}</p>
      <dl className="mt-6 space-y-6">
        {result.rows.map((r) => (
          <div key={r.label.en}>
            <dt className="mb-2 text-[0.95rem] text-foreground/90">{r.label[locale]}</dt>
            {series.map((s) => (
              <dd key={s.key} className="grid grid-cols-[5.5rem_minmax(0,1fr)_2.75rem] items-center gap-3 py-0.5 font-mono text-xs">
                <span className="text-muted-foreground">{s.label}</span>
                <span aria-hidden className="h-2.5 border-l">
                  <span className={`block h-full rounded-r ${s.bar}`} style={{ width: width(r[s.key]) }} />
                </span>
                <span className="text-right text-sm text-foreground tabular">{r[s.key].toFixed(result.digits)}</span>
              </dd>
            ))}
          </div>
        ))}
      </dl>
    </section>
  )
}
