import { describe, expect, it } from 'vitest'
import { createGame, gameReducer, gameStatus, ranking, totals, type Game, type Round } from './game'

const pts = (points: number) => ({ points, busted: false, flip7: false })

function withRounds(game: Game, ...rounds: number[][]): Game {
  return rounds.reduce<Game>((g, scores) => {
    const round: Round = Object.fromEntries(g.players.map((p, i) => [p.id, pts(scores[i])]))
    return gameReducer(g, { type: 'addRound', round })!
  }, game)
}

describe('game', () => {
  const base = createGame(['Anna', 'Ben', 'Clara'], 200)
  const [anna, ben, clara] = base.players

  it('summiert Punkte über Runden', () => {
    const g = withRounds(base, [10, 20, 30], [5, 5, 5])
    expect(totals(g)).toEqual({ [anna.id]: 15, [ben.id]: 25, [clara.id]: 35 })
    expect(ranking(g).map((r) => r.player.name)).toEqual(['Clara', 'Ben', 'Anna'])
  })

  it('läuft weiter, solange niemand das Ziel erreicht', () => {
    expect(gameStatus(withRounds(base, [199, 0, 0])).kind).toBe('playing')
  })

  it('höchste Punktzahl gewinnt, sobald jemand ≥ Ziel hat', () => {
    const s = gameStatus(withRounds(base, [150, 190, 0], [55, 0, 0]))
    expect(s).toEqual({ kind: 'finished', winner: anna })
  })

  it('erreichen mehrere das Ziel, gewinnt die höchste Punktzahl', () => {
    const s = gameStatus(withRounds(base, [205, 230, 0]))
    expect(s).toEqual({ kind: 'finished', winner: ben })
  })

  it('Gleichstand an der Spitze → weiterspielen', () => {
    const s = gameStatus(withRounds(base, [210, 210, 0]))
    expect(s.kind).toBe('tie')
  })

  it('undo entfernt die letzte Runde', () => {
    const g = gameReducer(withRounds(base, [1, 2, 3], [4, 5, 6]), { type: 'undoRound' })!
    expect(g.rounds).toHaveLength(1)
  })

  it('editRound ersetzt eine Runde', () => {
    const g = withRounds(base, [1, 2, 3])
    const round: Round = { [anna.id]: pts(9), [ben.id]: pts(9), [clara.id]: pts(9) }
    const edited = gameReducer(g, { type: 'editRound', index: 0, round })!
    expect(totals(edited)[anna.id]).toBe(9)
  })

  it('rematch behält Spieler, löscht Runden', () => {
    const g = gameReducer(withRounds(base, [1, 2, 3]), { type: 'rematch' })!
    expect(g.players).toEqual(base.players)
    expect(g.rounds).toHaveLength(0)
  })

  describe('Spieler bearbeiten', () => {
    it('neuer Spieler startet mit 0 und hat keine alten Rundeneinträge', () => {
      const g = gameReducer(withRounds(base, [10, 20, 30]), { type: 'addPlayer', name: ' David ' })!
      const david = g.players[3]
      expect(david.name).toBe('David')
      expect(totals(g)[david.id]).toBe(0)
      expect(g.rounds[0][david.id]).toBeUndefined()
    })

    it('umbenennen, leere Namen werden ignoriert', () => {
      const g = gameReducer(base, { type: 'renamePlayer', id: anna.id, name: 'Annika' })!
      expect(g.players[0].name).toBe('Annika')
      expect(gameReducer(g, { type: 'renamePlayer', id: anna.id, name: '  ' })).toBe(g)
    })

    it('entfernen, aber nie unter 2 Spieler', () => {
      const g = gameReducer(base, { type: 'removePlayer', id: clara.id })!
      expect(g.players.map((p) => p.name)).toEqual(['Anna', 'Ben'])
      expect(gameReducer(g, { type: 'removePlayer', id: ben.id })).toBe(g)
    })

    it('entfernter Spieler zählt nicht mehr für den Sieg', () => {
      const g = gameReducer(withRounds(base, [10, 20, 250]), { type: 'removePlayer', id: clara.id })!
      expect(gameStatus(g).kind).toBe('playing')
    })

    it('Reihenfolge ändern', () => {
      const g = gameReducer(base, { type: 'movePlayer', id: clara.id, dir: -1 })!
      expect(g.players.map((p) => p.name)).toEqual(['Anna', 'Clara', 'Ben'])
      expect(gameReducer(g, { type: 'movePlayer', id: anna.id, dir: -1 })).toBe(g)
    })
  })
})
