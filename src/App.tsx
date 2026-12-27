import { useEffect, useReducer, useState } from 'react'
import { HistoryScreen } from './components/HistoryScreen'
import { PlayersSheet } from './components/PlayersSheet'
import { RoundEntry } from './components/RoundEntry'
import { Scoreboard } from './components/Scoreboard'
import { SetupScreen } from './components/SetupScreen'
import { Sheet, SheetButton } from './components/Sheet'
import { WinnerScreen } from './components/WinnerScreen'
import { appReducer, loadAppState } from './lib/appState'
import { gameStatus } from './lib/game'
import { saveHistory } from './lib/history'
import { saveGame } from './lib/storage'

type View = { kind: 'board' } | { kind: 'entry'; editIndex?: number } | { kind: 'history' }

export default function App() {
  const [{ game, history }, dispatch] = useReducer(appReducer, undefined, loadAppState)
  const [view, setView] = useState<View>({ kind: 'board' })
  const [sheet, setSheet] = useState<'menu' | 'players' | null>(null)
  /** Namen des letzten Spiels, um sie bei "Neues Spiel" vorzubelegen */
  const [lastNames, setLastNames] = useState<string[]>([])

  useEffect(() => saveGame(game), [game])
  useEffect(() => saveHistory(history), [history])

  const back = () => setView({ kind: 'board' })

  if (view.kind === 'history') {
    return (
      <HistoryScreen
        history={history}
        onBack={back}
        onDeleteGame={(id) => dispatch({ type: 'deleteArchived', id })}
        onClearHistory={() => dispatch({ type: 'clearHistory' })}
      />
    )
  }

  if (!game) {
    return (
      <SetupScreen
        initialNames={lastNames}
        onOpenHistory={() => setView({ kind: 'history' })}
        onStart={(names, target) => {
          dispatch({ type: 'start', names, target })
          back()
        }}
      />
    )
  }

  const status = gameStatus(game)

  const newGame = () => {
    if (game.rounds.length > 0 && status.kind !== 'finished' && !confirm('Laufendes Spiel beenden?')) return
    setSheet(null)
    setLastNames(game.players.map((p) => p.name))
    dispatch({ type: 'reset' })
  }

  const undo = () => {
    if (confirm(`Runde ${game.rounds.length} löschen?`)) dispatch({ type: 'undoRound' })
  }

  if (view.kind === 'entry') {
    const editing = view.editIndex !== undefined
    const editRound = editing ? game.rounds[view.editIndex!] : undefined
    // Beim Bearbeiten nur Spieler zeigen, die in dieser Runde dabei waren (später Hinzugekommene nicht)
    const players = editRound ? game.players.filter((p) => editRound[p.id]) : game.players
    return (
      <RoundEntry
        players={players}
        roundNumber={editing ? view.editIndex! + 1 : game.rounds.length + 1}
        initial={editRound}
        onCancel={back}
        onSave={(round) => {
          dispatch(editing ? { type: 'editRound', index: view.editIndex!, round } : { type: 'addRound', round })
          back()
        }}
      />
    )
  }

  return (
    <>
      <Scoreboard
        game={game}
        onAddRound={() => setView({ kind: 'entry' })}
        onEditRound={(i) => setView({ kind: 'entry', editIndex: i })}
        onUndo={undo}
        onOpenMenu={() => setSheet('menu')}
      />

      {sheet === 'players' && <PlayersSheet game={game} dispatch={dispatch} onClose={() => setSheet(null)} />}

      {sheet === 'menu' && (
        <Sheet title="Menü" onClose={() => setSheet(null)}>
          <div className="flex flex-col gap-2 pb-2">
            <SheetButton onClick={() => setSheet('players')}>👥 Spieler bearbeiten</SheetButton>
            <SheetButton
              onClick={() => {
                setSheet(null)
                setView({ kind: 'history' })
              }}
            >
              📊 Verlauf & Statistik
            </SheetButton>
            <SheetButton onClick={newGame} danger>
              ⏹ Spiel beenden / Neues Spiel
            </SheetButton>
          </div>
        </Sheet>
      )}

      {status.kind === 'finished' && (
        <WinnerScreen
          game={game}
          winner={status.winner}
          onRematch={() => dispatch({ type: 'rematch' })}
          onNewGame={newGame}
          onUndo={() => setView({ kind: 'entry', editIndex: game.rounds.length - 1 })}
          onOpenHistory={() => setView({ kind: 'history' })}
        />
      )}
    </>
  )
}
