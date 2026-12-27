import { useState, type PointerEvent } from 'react'
import { useI18n } from '../i18n'
import { totalFor, type Game } from '../lib/game'

/** Farbe folgt dem Spieler (Sitzplatz), nie dem Rang */
const seriesColor = (index: number) => `var(--series-${(index % 8) + 1})`

const W = 360
const H = 220
const M = { top: 12, bottom: 26, left: 34 }
const PH = H - M.top - M.bottom
/** Direktbeschriftung an den Linienenden nur bis 4 Spieler, darüber übernimmt die Legende */
const MAX_DIRECT_LABELS = 4
const LABEL_GAP = 13

function niceStep(max: number) {
  const raw = max / 4
  const pow = 10 ** Math.floor(Math.log10(raw))
  return ([1, 2, 2.5, 5, 10].find((m) => m * pow >= raw) ?? 10) * pow
}

/** Endbeschriftungen vertikal auseinanderschieben, damit sie sich nicht überlappen */
function spreadLabels(ys: number[]): number[] {
  const order = ys.map((y, i) => ({ y, i })).sort((a, b) => a.y - b.y)
  for (let k = 1; k < order.length; k++) order[k].y = Math.max(order[k].y, order[k - 1].y + LABEL_GAP)
  const overflow = order.length ? order[order.length - 1].y - (M.top + PH) : 0
  if (overflow > 0) order.forEach((o) => (o.y -= overflow))
  const out: number[] = []
  order.forEach((o) => (out[o.i] = o.y))
  return out
}

export function ScoreChart({ game }: { game: Game }) {
  const [hover, setHover] = useState<number | null>(null)
  const { t } = useI18n()
  const n = game.rounds.length
  if (n === 0) return null

  // Kumulierte Punkte je Spieler, Runde 0 = Start bei 0
  const series = game.players.map((p, idx) => ({
    player: p,
    color: seriesColor(idx),
    values: Array.from({ length: n + 1 }, (_, r) => totalFor(game, p.id, r)),
  }))

  const maxVal = Math.max(game.target, ...series.flatMap((s) => s.values))
  const step = niceStep(maxVal)
  const yMax = Math.ceil(maxVal / step) * step
  const ticks = Array.from({ length: Math.round(yMax / step) + 1 }, (_, i) => i * step)

  const directLabels = series.length <= MAX_DIRECT_LABELS
  const right = directLabels ? 64 : 14
  const PW = W - M.left - right
  const x = (r: number) => M.left + (n === 0 ? 0 : (r / n) * PW)
  const y = (v: number) => M.top + PH - (v / yMax) * PH
  const xTickEvery = Math.ceil(n / 8)

  const labelYs = spreadLabels(series.map((s) => y(s.values[n])))

  const onPointer = (e: PointerEvent<SVGRectElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const rel = (e.clientX - rect.left) / rect.width
    setHover(Math.max(0, Math.min(n, Math.round(rel * n))))
  }

  const tooltipRows =
    hover === null
      ? []
      : [...series]
          .map((s) => ({ ...s, value: s.values[hover], delta: hover > 0 ? s.values[hover] - s.values[hover - 1] : 0 }))
          .sort((a, b) => b.value - a.value)

  return (
    <figure className="relative rounded-2xl bg-slate-900 p-2">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="block w-full touch-pan-y select-none"
        role="img"
        aria-label={t('chart.aria', { count: n })}
      >
        {/* Gitter + Achse */}
        {ticks.map((t) => (
          <g key={t}>
            <line
              x1={M.left}
              x2={M.left + PW}
              y1={y(t)}
              y2={y(t)}
              stroke={t === 0 ? 'var(--color-slate-600)' : 'var(--color-slate-800)'}
              strokeWidth={1}
            />
            <text x={M.left - 6} y={y(t)} dy="0.32em" textAnchor="end" className="fill-slate-400 text-[10px] tabular-nums">
              {t}
            </text>
          </g>
        ))}
        {Array.from({ length: n + 1 }, (_, r) => r)
          .filter((r) => r > 0 && (r % xTickEvery === 0 || r === n))
          .map((r) => (
            <text key={r} x={x(r)} y={H - 8} textAnchor="middle" className="fill-slate-400 text-[10px] tabular-nums">
              R{r}
            </text>
          ))}

        {/* Ziellinie */}
        <line
          x1={M.left}
          x2={M.left + PW}
          y1={y(game.target)}
          y2={y(game.target)}
          stroke="var(--color-slate-400)"
          strokeWidth={1}
          strokeDasharray="4 4"
        />
        <text x={M.left + 4} y={y(game.target) - 4} className="fill-slate-400 text-[10px]">
          {t('chart.target', { target: game.target })}
        </text>

        {/* Linien */}
        {series.map((s) => (
          <polyline
            key={s.player.id}
            points={s.values.map((v, r) => `${x(r)},${y(v)}`).join(' ')}
            fill="none"
            stroke={s.color}
            strokeWidth={2}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        ))}

        {/* Endpunkte mit Oberflächen-Ring + Direktbeschriftung */}
        {series.map((s, i) => (
          <g key={s.player.id}>
            <circle cx={x(n)} cy={y(s.values[n])} r={4} fill={s.color} stroke="var(--color-slate-900)" strokeWidth={2} />
            {directLabels && (
              <text x={x(n) + 8} y={labelYs[i]} dy="0.32em" className="fill-slate-200 text-[11px] font-semibold">
                {s.player.name.length > 8 ? `${s.player.name.slice(0, 7)}…` : s.player.name}
              </text>
            )}
          </g>
        ))}

        {/* Fadenkreuz */}
        {hover !== null && (
          <g pointerEvents="none">
            <line x1={x(hover)} x2={x(hover)} y1={M.top} y2={M.top + PH} stroke="var(--color-slate-500)" strokeWidth={1} />
            {series.map((s) => (
              <circle
                key={s.player.id}
                cx={x(hover)}
                cy={y(s.values[hover])}
                r={4.5}
                fill={s.color}
                stroke="var(--color-slate-900)"
                strokeWidth={2}
              />
            ))}
          </g>
        )}

        {/* Trefferfläche größer als die Linien */}
        <rect
          x={M.left - 10}
          y={0}
          width={PW + 20}
          height={H}
          fill="transparent"
          onPointerMove={onPointer}
          onPointerDown={onPointer}
          onPointerLeave={(e) => e.pointerType === 'mouse' && setHover(null)}
        />
      </svg>

      {hover !== null && (
        <div
          className="pointer-events-none absolute top-2 z-10 min-w-32 rounded-xl bg-slate-800/95 px-3 py-2 text-sm shadow-lg ring-1 ring-white/10"
          style={x(hover) / W > 0.5 ? { left: `${(M.left / W) * 100}%` } : { right: `${(right / W) * 100}%` }}
        >
          <p className="mb-1 text-xs font-semibold text-slate-400">{hover === 0 ? t('chart.start') : t('chart.afterRound', { n: hover })}</p>
          {tooltipRows.map((r) => (
            <p key={r.player.id} className="flex items-center gap-2 tabular-nums">
              <span className="h-0.5 w-3 rounded-full" style={{ background: r.color }} />
              <span className="font-bold text-white">{r.value}</span>
              {hover > 0 && <span className="text-xs text-slate-400">{r.delta >= 0 ? `+${r.delta}` : r.delta}</span>}
              <span className="ml-auto pl-2 text-slate-300">{r.player.name}</span>
            </p>
          ))}
        </div>
      )}

      {/* Legende (immer bei ≥ 2 Spielern) */}
      <figcaption className="flex flex-wrap gap-x-3 gap-y-1 px-2 pt-1 pb-1 text-xs text-slate-300">
        {series.map((s) => (
          <span key={s.player.id} className="flex items-center gap-1.5">
            <span className="h-0.5 w-3.5 rounded-full" style={{ background: s.color }} />
            {s.player.name}
          </span>
        ))}
      </figcaption>
    </figure>
  )
}
