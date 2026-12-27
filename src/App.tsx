import { useEffect, useReducer, useState } from 'react'
import { HistoryScreen } from './components/HistoryScreen'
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
  const [menuOpen, setMenuOpen] = useState(false)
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
    setMenuOpen(false)
    setLastNames(game.players.map((p) => p.name))
    dispatch({ type: 'reset' })
  }

  const undo = () => {
    if (confirm(`Runde ${game.rounds.length} löschen?`)) dispatch({ type: 'undoRound' })
  }

  if (view.kind === 'entry') {
    const editing = view.editIndex !== undefined
    return (
      <RoundEntry
        players={game.players}
        roundNumber={editing ? view.editIndex! + 1 : game.rounds.length + 1}
        initial={editing ? game.rounds[view.editIndex!] : undefined}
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
        onOpenMenu={() => setMenuOpen(true)}
      />

      {menuOpen && (
        <Sheet title="Menü" onClose={() => setMenuOpen(false)}>
          <div className="flex flex-col gap-2 pb-2">
            <SheetButton
              onClick={() => {
                setMenuOpen(false)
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
