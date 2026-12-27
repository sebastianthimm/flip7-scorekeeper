import { useEffect, useReducer, useState } from 'react'
import { RoundEntry } from './components/RoundEntry'
import { Scoreboard } from './components/Scoreboard'
import { SetupScreen } from './components/SetupScreen'
import { WinnerScreen } from './components/WinnerScreen'
import { gameReducer, gameStatus } from './lib/game'
import { loadGame, saveGame } from './lib/storage'

type View = { kind: 'board' } | { kind: 'entry'; editIndex?: number }

export default function App() {
  const [game, dispatch] = useReducer(gameReducer, null, loadGame)
  const [view, setView] = useState<View>({ kind: 'board' })
  /** Namen des letzten Spiels, um sie bei "Neues Spiel" vorzubelegen */
  const [lastNames, setLastNames] = useState<string[]>([])

  useEffect(() => saveGame(game), [game])

  if (!game) {
    return (
      <SetupScreen
        initialNames={lastNames}
        onStart={(names, target) => {
          dispatch({ type: 'start', names, target })
          setView({ kind: 'board' })
        }}
      />
    )
  }

  const newGame = () => {
    if (game.rounds.length > 0 && gameStatus(game).kind !== 'finished' && !confirm('Laufendes Spiel beenden?')) return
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
        onCancel={() => setView({ kind: 'board' })}
        onSave={(round) => {
          dispatch(editing ? { type: 'editRound', index: view.editIndex!, round } : { type: 'addRound', round })
          setView({ kind: 'board' })
        }}
      />
    )
  }

  const status = gameStatus(game)

  return (
    <>
      <Scoreboard
        game={game}
        onAddRound={() => setView({ kind: 'entry' })}
        onEditRound={(i) => setView({ kind: 'entry', editIndex: i })}
        onUndo={undo}
        onNewGame={newGame}
      />
      {status.kind === 'finished' && (
        <WinnerScreen
          game={game}
          winner={status.winner}
          onRematch={() => dispatch({ type: 'rematch' })}
          onNewGame={newGame}
          onUndo={() => setView({ kind: 'entry', editIndex: game.rounds.length - 1 })}
        />
      )}
    </>
  )
}
