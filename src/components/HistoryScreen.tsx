import { useState } from 'react'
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

const formatDate = (ts: number) =>
  new Date(ts).toLocaleString('de-DE', {
    weekday: 'short',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })

const pct = (a: number, b: number) => (b ? Math.round((a / b) * 100) : 0)

export function HistoryScreen({ history, onBack, onDeleteGame, onClearHistory, onDeletePlayer }: Props) {
  const [tab, setTab] = useState<'stats' | 'games'>('stats')
  const [openId, setOpenId] = useState<string | null>(null)

  const open = history.find((g) => g.id === openId)
  if (open) {
    return (
      <GameDetail
        game={open}
        onBack={() => setOpenId(null)}
        onDelete={() => {
          if (confirm('Dieses Spiel aus dem Verlauf löschen?')) {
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
          ← Zurück
        </button>
        <h1 className="text-xl font-black">Verlauf & Statistik</h1>
      </header>

      <div className="mb-4 flex rounded-xl bg-slate-800 p-1 font-semibold">
        {(
          [
            ['stats', 'Statistik'],
            ['games', `Spiele (${history.length})`],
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
          Noch keine abgeschlossenen Spiele.
          <br />
          Sobald ein Spiel einen Sieger hat, taucht es hier auf.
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
                        <span className="text-lg font-bold">🏆 {winner?.name ?? '(gelöscht)'}</span>
                        <span className="text-xs text-slate-400">{formatDate(g.finishedAt)}</span>
                      </div>
                      <p className="mt-1 truncate text-sm text-slate-400">
                        {ranking(g)
                          .map((r) => `${r.player.name} ${r.total}`)
                          .join(' · ')}
                      </p>
                      <p className="text-xs text-slate-500">
                        {g.rounds.length} {g.rounds.length === 1 ? 'Runde' : 'Runden'} · Ziel {g.target}
                      </p>
                    </button>
                  </li>
                )
              })}
          </ul>
          <button
            onClick={() => {
              if (confirm('Wirklich den gesamten Verlauf löschen? Das kann nicht rückgängig gemacht werden.'))
                onClearHistory()
            }}
            className="mt-6 py-3 text-sm font-semibold text-slate-500 hover:text-rose-400"
          >
            Gesamten Verlauf löschen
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

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-2">
        <Tile label="Spiele" value={rec.games} />
        <Tile label="Runden" value={rec.rounds} />
        {rec.bestRound && <Tile label="Beste Runde" value={rec.bestRound.points} sub={rec.bestRound.name} />}
        {rec.bestGame && <Tile label="Bestes Spiel" value={rec.bestGame.points} sub={rec.bestGame.name} />}
      </div>

      <ol className="flex flex-col gap-2">
        {stats.map((s, i) => (
          <li key={s.key} className="rounded-2xl bg-slate-800/80 px-4 py-3">
            <div className="flex items-center gap-3">
              <span className="w-6 text-center text-lg font-bold text-slate-400">{i === 0 ? '👑' : i + 1}</span>
              <span className="flex-1 truncate text-lg font-semibold">{s.name}</span>
              <span className="text-right">
                <span className="text-2xl font-black tabular-nums">{s.wins}</span>
                <span className="text-sm text-slate-400"> / {s.games} Siege</span>
              </span>
            </div>
            <dl className="mt-2 grid grid-cols-3 gap-x-2 gap-y-1 text-center text-sm">
              <Stat label="Ø / Runde" value={s.avgPerRound.toFixed(1).replace('.', ',')} />
              <Stat label="Siegquote" value={`${pct(s.wins, s.games)} %`} />
              <Stat label="Beste Runde" value={s.bestRound} />
              <Stat label="Bust" value={`${s.busts}× (${pct(s.busts, s.rounds)} %)`} />
              <Stat label="Flip 7" value={`${s.flip7s}×`} />
              <Stat label="Bestes Spiel" value={s.bestGame} />
            </dl>
            <div className="mt-2 flex justify-end">
              <button
                onClick={() => {
                  const msg =
                    `${s.name} aus dem Verlauf löschen?\n\n` +
                    `${s.name} wird aus ${s.games === 1 ? '1 Spiel' : `${s.games} Spielen`} entfernt` +
                    '.' +
                    (s.wins ? `\nGewonnene Spiele bleiben erhalten, als Sieger steht dort „(gelöscht)“.` : '') +
                    '\nDas kann nicht rückgängig gemacht werden.'
                  if (confirm(msg)) onDeletePlayer(s.key)
                }}
                className="rounded-lg px-2 py-1 text-xs font-semibold text-slate-500 hover:text-rose-400"
              >
                🗑 Aus Verlauf löschen
              </button>
            </div>
          </li>
        ))}
      </ol>
      <p className="text-center text-xs text-slate-500">
        Spieler werden über ihren Namen zusammengefasst. Flip 7 wird nur bei Eingabe über Karten erkannt.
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
  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col px-4 safe-top safe-bottom">
      <header className="flex items-center gap-2 py-3">
        <button onClick={onBack} className="rounded-xl px-2 py-2 font-semibold text-slate-400 hover:text-slate-200">
          ← Zurück
        </button>
        <div>
          <h1 className="text-xl font-black">Spiel vom {new Date(game.finishedAt).toLocaleDateString('de-DE')}</h1>
          <p className="text-sm text-slate-400">
            {game.rounds.length} {game.rounds.length === 1 ? 'Runde' : 'Runden'} · Ziel {game.target}
          </p>
        </div>
      </header>

      {!game.players.some((p) => p.id === game.winnerId) && (
        <p className="mb-3 rounded-xl bg-slate-800 px-4 py-2 text-sm text-slate-400">
          🏆 Der Sieger dieses Spiels wurde aus dem Verlauf gelöscht.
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
        <h2 className="mb-2 text-sm font-semibold tracking-wide text-slate-400 uppercase">Punkteverlauf</h2>
        <ScoreChart game={game} />
      </section>

      <section className="mt-6">
        <h2 className="mb-2 text-sm font-semibold tracking-wide text-slate-400 uppercase">Runden</h2>
        <RoundTable game={game} />
      </section>

      <button onClick={onDelete} className="mt-auto py-6 text-sm font-semibold text-slate-500 hover:text-rose-400">
        Spiel aus Verlauf löschen
      </button>
    </div>
  )
}
