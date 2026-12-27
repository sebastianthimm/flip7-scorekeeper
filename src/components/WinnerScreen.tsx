import { useI18n } from '../i18n'
import { ranking, type Game, type Player } from '../lib/game'
import { ScoreChart } from './ScoreChart'

interface Props {
  game: Game
  winner: Player
  onRematch: () => void
  onNewGame: () => void
  onUndo: () => void
  onOpenHistory: () => void
}

export function WinnerScreen({ game, winner, onRematch, onNewGame, onUndo, onOpenHistory }: Props) {
  const ranked = ranking(game)
  const { t } = useI18n()
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/95 backdrop-blur">
      <div className="mx-auto flex min-h-dvh max-w-md flex-col px-4 safe-top safe-bottom">
        <div className="py-10 text-center">
          <div className="text-7xl">🏆</div>
          <h1 className="mt-4 text-4xl font-black text-accent">{winner.name}</h1>
          <p className="mt-1 text-lg text-slate-300">{t('winner.afterRounds', { count: game.rounds.length })}</p>
        </div>

        <ol className="flex flex-col gap-2">
          {ranked.map(({ player, total }, i) => (
            <li
              key={player.id}
              className={`flex items-center gap-3 rounded-2xl px-4 py-3 ${
                i === 0 ? 'bg-amber-400 text-ink' : 'bg-slate-800'
              }`}
            >
              <span className="w-6 text-center font-bold">{i + 1}.</span>
              <span className="flex-1 truncate text-lg font-semibold">{player.name}</span>
              <span className="text-2xl font-black tabular-nums">{total}</span>
            </li>
          ))}
        </ol>

        <div className="mt-4">
          <ScoreChart game={game} />
        </div>

        <div className="mt-auto flex flex-col gap-2 pt-8">
          <button
            onClick={onRematch}
            className="w-full rounded-2xl bg-amber-400 py-4 text-xl font-black text-ink"
          >
            {t('winner.rematch')}
          </button>
          <button onClick={onNewGame} className="w-full rounded-2xl bg-slate-800 py-4 text-lg font-bold">
            {t('winner.newGame')}
          </button>
          <button onClick={onOpenHistory} className="w-full rounded-2xl bg-slate-800 py-4 text-lg font-bold">
            📊 {t('winner.viewStats')}
          </button>
          <button onClick={onUndo} className="w-full py-3 text-sm font-semibold text-slate-400">
            ↶ {t('winner.fixLastRound')}
          </button>
        </div>
      </div>
    </div>
  )
}
