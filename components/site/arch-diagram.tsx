import type { Architecture, ArchNode } from "@/lib/content/types"
import type { Locale } from "@/lib/i18n/config"

const COLUMN_OF: Record<ArchNode["group"], number> = { client: 0, service: 1, data: 2, external: 2 }
const W = 168
const H = 40
const COL_GAP = 64
const ROW_GAP = 22

const tone: Record<ArchNode["group"], { stroke: string; text: string; fill: string }> = {
  client: { stroke: "hsl(var(--border))", text: "hsl(var(--foreground))", fill: "hsl(var(--pane-raised))" },
  service: { stroke: "hsl(var(--primary) / 0.7)", text: "hsl(var(--foreground))", fill: "hsl(var(--pane-raised))" },
  data: { stroke: "hsl(var(--success) / 0.7)", text: "hsl(var(--foreground))", fill: "hsl(var(--pane-raised))" },
  external: { stroke: "hsl(var(--comment))", text: "hsl(var(--muted-foreground))", fill: "hsl(var(--pane))" },
}

/** Diagrama de cajas en tres columnas: clientes → servicios → datos y externos. */
export function ArchDiagram({ arch, title, locale }: { arch: Architecture; title: string; locale: Locale }) {
  const label = (n: ArchNode) => (typeof n.label === "string" ? n.label : n.label[locale])
  const columns: ArchNode[][] = [[], [], []]
  arch.nodes.forEach((n) => columns[COLUMN_OF[n.group]].push(n))
  const used = columns.filter((c) => c.length)
  const rows = Math.max(...used.map((c) => c.length))
  const height = rows * H + (rows - 1) * ROW_GAP
  const width = used.length * W + (used.length - 1) * COL_GAP

  const pos = new Map<string, { x: number; y: number }>()
  used.forEach((col, ci) => {
    const colH = col.length * H + (col.length - 1) * ROW_GAP
    const offset = (height - colH) / 2
    col.forEach((n, ri) => pos.set(n.id, { x: ci * (W + COL_GAP), y: offset + ri * (H + ROW_GAP) }))
  })

  const pad = 8
  return (
    <svg
      viewBox={`${-pad} ${-pad} ${width + pad * 2} ${height + pad * 2}`}
      role="img"
      aria-label={title}
      className="h-auto w-full max-w-3xl font-mono"
    >
      <title>{title}</title>
      <defs>
        <marker id="arch-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0L8 4L0 8z" fill="hsl(var(--comment))" />
        </marker>
      </defs>
      {arch.edges.map(([a, b]) => {
        const p = pos.get(a)
        const q = pos.get(b)
        if (!p || !q) return null
        let d: string
        if (Math.abs(p.x - q.x) < 1) {
          // misma columna: de abajo hacia arriba
          const x = p.x + W / 2
          d = q.y > p.y ? `M${x} ${p.y + H} L${x} ${q.y - 2}` : `M${x} ${p.y} L${x} ${q.y + H + 2}`
        } else {
          const right = q.x > p.x
          const x1 = right ? p.x + W : p.x
          const y1 = p.y + H / 2
          const x2 = right ? q.x - 2 : q.x + W + 2
          const y2 = q.y + H / 2
          const mx = (x1 + x2) / 2
          d = `M${x1} ${y1} C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}`
        }
        return <path key={a + b} d={d} fill="none" stroke="hsl(var(--comment))" strokeWidth="1.25" markerEnd="url(#arch-arrow)" />
      })}
      {arch.nodes.map((n) => {
        const p = pos.get(n.id)!
        const t = tone[n.group]
        return (
          <g key={n.id}>
            <rect x={p.x} y={p.y} width={W} height={H} rx="5" fill={t.fill} stroke={t.stroke} strokeWidth="1.25" />
            <text x={p.x + W / 2} y={p.y + H / 2 + 4} textAnchor="middle" fontSize="12.5" fill={t.text}>
              {label(n)}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
