import { useState } from 'react'
import { useI18n } from '../i18n'
import { ranking } from '../lib/game'
import type { ArchivedGame } from '../lib/history'
import { playerStats, records } from '../lib/stats'
import { RoundTable } from './RoundTable'
import { ScoreChart } from './ScoreChart'

interface Props {
  history: ArchivedGame[]
  onBack: () => void
  onDeleteGame: (id: string) => void
  onClearHistory: () => void
  onDeletePlayer: (key: string) => void
}

const DATE_TIME: Intl.DateTimeFormatOptions = {
  weekday: 'short',
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
}
const DATE_ONLY: Intl.DateTimeFormatOptions = { day: '2-digit', month: '2-digit', year: 'numeric' }
const ratio = (a: number, b: number) => (b ? a / b : 0)

export function HistoryScreen({ history, onBack, onDeleteGame, onClearHistory, onDeletePlayer }: Props) {
  const [tab, setTab] = useState<'stats' | 'games'>('stats')
  const [openId, setOpenId] = useState<string | null>(null)
  const { t, formatDate } = useI18n()

  const open = history.find((g) => g.id === openId)
  if (open) {
    return (
      <GameDetail
        game={open}
        onBack={() => setOpenId(null)}
        onDelete={() => {
          if (confirm(t('history.confirmDeleteGame'))) {
            onDeleteGame(open.id)
            setOpenId(null)
          }
        }}
      />
    )
  }

  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col px-4 safe-top safe-bottom">
      <header className="flex items-center gap-2 py-3">
        <button onClick={onBack} className="rounded-xl px-2 py-2 font-semibold text-slate-400 hover:text-slate-200">
          ← {t('common.back')}
        </button>
        <h1 className="text-xl font-black">{t('nav.history')}</h1>
      </header>

      <div className="mb-4 flex rounded-xl bg-slate-800 p-1 font-semibold">
        {(
          [
            ['stats', t('history.tabStats')],
            ['games', t('history.tabGames', { count: history.length })],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`flex-1 rounded-lg py-2 ${tab === key ? 'bg-slate-600 text-white' : 'text-slate-400'}`}
          >
            {label}
          </button>
        ))}
      </div>

      {history.length === 0 ? (
        <p className="mt-10 text-center text-slate-400">
          {t('history.empty')}
          <br />
          {t('history.emptyHint')}
        </p>
      ) : tab === 'stats' ? (
        <StatsView history={history} onDeletePlayer={onDeletePlayer} />
      ) : (
        <>
          <ul className="flex flex-col gap-2">
            {[...history]
              .sort((a, b) => b.finishedAt - a.finishedAt)
              .map((g) => {
                const winner = g.players.find((p) => p.id === g.winnerId)
                return (
                  <li key={g.id}>
                    <button
                      onClick={() => setOpenId(g.id)}
                      className="w-full rounded-2xl bg-slate-800/80 px-4 py-3 text-left hover:bg-slate-800"
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-lg font-bold">🏆 {winner?.name ?? t('history.deletedPlayer')}</span>
                        <span className="text-xs text-slate-400">{formatDate(g.finishedAt, DATE_TIME)}</span>
                      </div>
                      <p className="mt-1 truncate text-sm text-slate-400">
                        {ranking(g)
                          .map((r) => `${r.player.name} ${r.total}`)
                          .join(' · ')}
                      </p>
                      <p className="text-xs text-slate-500">
                        {t('history.gameMeta', { count: g.rounds.length, target: g.target })}
                      </p>
                    </button>
                  </li>
                )
              })}
          </ul>
          <button
            onClick={() => {
              if (confirm(t('history.confirmClear')))
                onClearHistory()
            }}
            className="mt-6 py-3 text-sm font-semibold text-slate-500 hover:text-rose-400"
          >
            {t('history.clear')}
          </button>
        </>
      )}
    </div>
  )
}

function StatsView({
  history,
  onDeletePlayer,
}: {
  history: ArchivedGame[]
  onDeletePlayer: (key: string) => void
}) {
  const stats = playerStats(history)
  const rec = records(history)
  const { t, formatNumber } = useI18n()
  const percent = (r: number) => formatNumber(r, { style: 'percent', maximumFractionDigits: 0 })

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-2">
        <Tile label={t('stats.games')} value={rec.games} />
        <Tile label={t('stats.rounds')} value={rec.rounds} />
        {rec.bestRound && <Tile label={t('stats.bestRound')} value={rec.bestRound.points} sub={rec.bestRound.name} />}
        {rec.bestGame && <Tile label={t('stats.bestGame')} value={rec.bestGame.points} sub={rec.bestGame.name} />}
      </div>

      <ol className="flex flex-col gap-2">
        {stats.map((s, i) => (
          <li key={s.key} className="rounded-2xl bg-slate-800/80 px-4 py-3">
            <div className="flex items-center gap-3">
              <span className="w-6 text-center text-lg font-bold text-slate-400">{i === 0 ? '👑' : i + 1}</span>
              <span className="flex-1 truncate text-lg font-semibold">{s.name}</span>
              <span className="text-right">
                <span className="text-2xl font-black tabular-nums">{s.wins}</span>
                <span className="text-sm text-slate-400"> {t('stats.winsOf', { count: s.games })}</span>
              </span>
            </div>
            <dl className="mt-2 grid grid-cols-3 gap-x-2 gap-y-1 text-center text-sm">
              <Stat
                label={t('stats.avgPerRound')}
                value={formatNumber(s.avgPerRound, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}
              />
              <Stat label={t('stats.winRate')} value={percent(ratio(s.wins, s.games))} />
              <Stat label={t('stats.bestRound')} value={s.bestRound} />
              <Stat label={t('stats.busts')} value={`${s.busts}× (${percent(ratio(s.busts, s.rounds))})`} />
              <Stat label={t('stats.flip7s')} value={`${s.flip7s}×`} />
              <Stat label={t('stats.bestGame')} value={s.bestGame} />
            </dl>
            <div className="mt-2 flex justify-end">
              <button
                onClick={() => {
                  const msg = [
                    t('stats.confirmDeletePlayer', { name: s.name }),
                    '',
                    t('stats.confirmDeletePlayerGames', { name: s.name, count: s.games }),
                    ...(s.wins ? [t('stats.confirmDeletePlayerWins')] : []),
                    t('common.cannotUndo'),
                  ].join('\n')
                  if (confirm(msg)) onDeletePlayer(s.key)
                }}
                className="rounded-lg px-2 py-1 text-xs font-semibold text-slate-500 hover:text-rose-400"
              >
                🗑 {t('stats.deletePlayer')}
              </button>
            </div>
          </li>
        ))}
      </ol>
      <p className="text-center text-xs text-slate-500">
        {t('stats.footnote')}
      </p>
    </div>
  )
}

function Tile({ label, value, sub }: { label: string; value: number; sub?: string }) {
  return (
    <div className="rounded-2xl bg-slate-900 px-4 py-3">
      <p className="text-xs font-semibold tracking-wide text-slate-400 uppercase">{label}</p>
      <p className="text-3xl font-black tabular-nums">{value}</p>
      {sub && <p className="truncate text-sm text-slate-400">{sub}</p>}
    </div>
  )
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-lg bg-slate-900/60 px-1 py-1.5">
      <dt className="text-[11px] text-slate-400">{label}</dt>
      <dd className="font-bold tabular-nums">{value}</dd>
    </div>
  )
}

function GameDetail({ game, onBack, onDelete }: { game: ArchivedGame; onBack: () => void; onDelete: () => void }) {
  const ranked = ranking(game)
  const { t, formatDate } = useI18n()
  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col px-4 safe-top safe-bottom">
      <header className="flex items-center gap-2 py-3">
        <button onClick={onBack} className="rounded-xl px-2 py-2 font-semibold text-slate-400 hover:text-slate-200">
          ← {t('common.back')}
        </button>
        <div>
          <h1 className="text-xl font-black">{t('history.gameOf', { date: formatDate(game.finishedAt, DATE_ONLY) })}</h1>
          <p className="text-sm text-slate-400">
            {t('history.gameMeta', { count: game.rounds.length, target: game.target })}
          </p>
        </div>
      </header>

      {!game.players.some((p) => p.id === game.winnerId) && (
        <p className="mb-3 rounded-xl bg-slate-800 px-4 py-2 text-sm text-slate-400">
          🏆 {t('history.winnerDeleted')}
        </p>
      )}

      <ol className="flex flex-col gap-2">
        {ranked.map(({ player, total }, i) => (
          <li
            key={player.id}
            className={`flex items-center gap-3 rounded-2xl px-4 py-3 ${
              player.id === game.winnerId ? 'bg-amber-400 text-ink' : 'bg-slate-800'
            }`}
          >
            <span className="w-6 text-center font-bold">{player.id === game.winnerId ? '🏆' : `${i + 1}.`}</span>
            <span className="flex-1 truncate text-lg font-semibold">{player.name}</span>
            <span className="text-2xl font-black tabular-nums">{total}</span>
          </li>
        ))}
      </ol>

      <section className="mt-6">
        <h2 className="mb-2 text-sm font-semibold tracking-wide text-slate-400 uppercase">{t('chart.title')}</h2>
        <ScoreChart game={game} />
      </section>

      <section className="mt-6">
        <h2 className="mb-2 text-sm font-semibold tracking-wide text-slate-400 uppercase">{t('board.rounds')}</h2>
        <RoundTable game={game} />
      </section>

      <button onClick={onDelete} className="mt-auto py-6 text-sm font-semibold text-slate-500 hover:text-rose-400">
        {t('history.deleteGame')}
      </button>
    </div>
  )
}
