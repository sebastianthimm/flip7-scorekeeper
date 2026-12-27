import { gameStatus, ranking, type Game } from '../lib/game'
import { RoundTable } from './RoundTable'
import { ScoreChart } from './ScoreChart'

interface Props {
  game: Game
  onAddRound: () => void
  onEditRound: (index: number) => void
  onUndo: () => void
  onOpenMenu: () => void
}

export function Scoreboard({ game, onAddRound, onEditRound, onUndo, onOpenMenu }: Props) {
  const ranked = ranking(game)
  const status = gameStatus(game)
  const leaderTotal = ranked[0]?.total ?? 0
  const roundNo = game.rounds.length + 1

  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col px-4 safe-top">
      <header className="flex items-center justify-between py-3">
        <div>
          <h1 className="text-2xl font-black">Runde {roundNo}</h1>
          <p className="text-sm text-slate-400">Ziel: {game.target} Punkte</p>
        </div>
        <button
          onClick={onOpenMenu}
          aria-label="Menü"
          className="rounded-xl bg-slate-800 px-4 py-2 text-lg font-semibold text-slate-300 hover:bg-slate-700"
        >
          ☰
        </button>
      </header>

      {status.kind === 'tie' && (
        <div className="mb-3 rounded-xl bg-amber-400/15 px-4 py-3 text-amber-300">
          Gleichstand an der Spitze ({status.leaders.map((p) => p.name).join(', ')}) – noch eine Runde!
        </div>
      )}

      {/* Rangliste */}
      <ol className="flex flex-col gap-2">
        {ranked.map(({ player, total }, i) => {
          const pct = Math.min(100, (total / game.target) * 100)
          const isLeader = total === leaderTotal && total > 0
          return (
            <li key={player.id} className="relative overflow-hidden rounded-2xl bg-slate-800/80 px-4 py-3">
              <div
                className={`absolute inset-y-0 left-0 ${isLeader ? 'bg-amber-400/20' : 'bg-sky-400/10'}`}
                style={{ width: `${pct}%` }}
              />
              <div className="relative flex items-center gap-3">
                <span className="w-6 text-center text-lg font-bold text-slate-400">
                  {isLeader ? '👑' : i + 1}
                </span>
                <span className="flex-1 truncate text-lg font-semibold">{player.name}</span>
                <span className="text-2xl font-black tabular-nums">{total}</span>
              </div>
            </li>
          )
        })}
      </ol>

      {/* Rundenübersicht */}
      {game.rounds.length > 0 && (
        <section className="mt-6">
          <div className="mb-2 flex items-center justify-between">
            <h2 className="text-sm font-semibold tracking-wide text-slate-400 uppercase">Runden</h2>
            <button onClick={onUndo} className="text-sm font-semibold text-slate-400 hover:text-rose-400">
              ↶ Letzte Runde löschen
            </button>
          </div>
          <RoundTable game={game} onEditRound={onEditRound} />
          <p className="mt-2 text-xs text-slate-500">Tippe auf eine Runde (R1, R2 …), um sie zu korrigieren.</p>
        </section>
      )}

      {game.rounds.length > 0 && (
        <section className="mt-6">
          <h2 className="mb-2 text-sm font-semibold tracking-wide text-slate-400 uppercase">Punkteverlauf</h2>
          <ScoreChart game={game} />
        </section>
      )}

      <div className="sticky bottom-0 mt-auto bg-gradient-to-t from-slate-950 via-slate-950 to-transparent pt-6 safe-bottom">
        <button
          onClick={onAddRound}
          className="w-full rounded-2xl bg-amber-400 py-4 text-xl font-black text-slate-950 shadow-lg shadow-amber-400/20 active:scale-[0.99]"
        >
          Runde {roundNo} eintragen
        </button>
      </div>
    </div>
  )
}
