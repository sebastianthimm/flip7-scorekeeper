import { gameStatus, ranking, type Game } from '../lib/game'

interface Props {
  game: Game
  onAddRound: () => void
  onEditRound: (index: number) => void
  onUndo: () => void
  onNewGame: () => void
}

export function Scoreboard({ game, onAddRound, onEditRound, onUndo, onNewGame }: Props) {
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
          onClick={onNewGame}
          className="rounded-xl bg-slate-800 px-3 py-2 text-sm font-semibold text-slate-300 hover:bg-slate-700"
        >
          Neues Spiel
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
          <div className="overflow-x-auto rounded-2xl bg-slate-900">
            <table className="w-full text-center tabular-nums">
              <thead>
                <tr className="text-slate-400">
                  <th className="sticky left-0 bg-slate-900 px-3 py-2 text-left font-semibold">Spieler</th>
                  {game.rounds.map((_, i) => (
                    <th key={i} className="px-1 py-1">
                      <button
                        onClick={() => onEditRound(i)}
                        title="Runde bearbeiten"
                        className="min-w-10 rounded-lg px-2 py-1 font-semibold hover:bg-slate-800 hover:text-amber-400"
                      >
                        R{i + 1}
                      </button>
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
                          {s?.busted ? (
                            <span className="text-rose-400">✗</span>
                          ) : (
                            <span className={s?.flip7 ? 'font-bold text-amber-400' : ''}>{s?.points ?? 0}</span>
                          )}
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-slate-500">Tippe auf eine Runde (R1, R2 …), um sie zu korrigieren.</p>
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
