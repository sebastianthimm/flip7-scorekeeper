import { useI18n } from '../i18n'
import type { Game } from '../lib/game'

interface Props {
  game: Game
  /** Wenn gesetzt, sind die Rundenköpfe (R1, R2 …) antippbar */
  onEditRound?: (index: number) => void
}

export function RoundTable({ game, onEditRound }: Props) {
  const { t } = useI18n()
  return (
    <div className="overflow-x-auto rounded-2xl bg-slate-900">
      <table className="w-full text-center tabular-nums">
        <thead>
          <tr className="text-slate-400">
            <th className="sticky left-0 bg-slate-900 px-3 py-2 text-left font-semibold">{t('table.player')}</th>
            {game.rounds.map((_, i) => (
              <th key={i} className="px-1 py-1">
                {onEditRound ? (
                  <button
                    onClick={() => onEditRound(i)}
                    title={t('table.editRound')}
                    className="min-w-10 rounded-lg px-2 py-1 font-semibold hover:bg-slate-800 hover:text-accent"
                  >
                    {t('round.short', { n: i + 1 })}
                  </button>
                ) : (
                  <span className="inline-block min-w-10 px-2 py-1 font-semibold">{t('round.short', { n: i + 1 })}</span>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {game.players.map((p) => (
            <tr key={p.id} className="border-t border-slate-800">
              <td className="sticky left-0 max-w-28 truncate bg-slate-900 px-3 py-2 text-left">{p.name}</td>
              {game.rounds.map((r, i) => {
                const s = r[p.id]
                return (
                  <td key={i} className="px-2 py-2">
                    {!s ? (
                      <span className="text-slate-600">–</span>
                    ) : s.busted ? (
                      <span className="text-rose-400">✗</span>
                    ) : (
                      <span className={s.flip7 ? 'font-bold text-accent' : ''}>{s.points}</span>
                    )}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
