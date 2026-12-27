import { DEFAULT_TARGET, type Hand } from './scoring'

export interface Player {
  id: string
  name: string
}

/** Ergebnis eines Spielers in einer Runde */
export interface PlayerRoundScore {
  points: number
  busted: boolean
  flip7: boolean
  /** Falls über den Karten-Rechner eingegeben: die Karten (zum späteren Bearbeiten) */
  hand?: Hand
}

/** Eine Runde: Ergebnis je Spieler-ID */
export type Round = Record<string, PlayerRoundScore>

export interface Game {
  id: string
  createdAt: number
  target: number
  players: Player[]
  rounds: Round[]
}

export type GameStatus =
  | { kind: 'playing' }
  | { kind: 'tie'; leaders: Player[] }
  | { kind: 'finished'; winner: Player }

export const newId = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : Math.random().toString(36).slice(2) + Date.now().toString(36)

export function createGame(names: string[], target = DEFAULT_TARGET): Game {
  return {
    id: newId(),
    createdAt: Date.now(),
    target,
    players: names.map((name) => ({ id: newId(), name: name.trim() })),
    rounds: [],
  }
}

export function totalFor(game: Game, playerId: string, upToRound = game.rounds.length): number {
  return game.rounds
    .slice(0, upToRound)
    .reduce((sum, round) => sum + (round[playerId]?.points ?? 0), 0)
}

export function totals(game: Game): Record<string, number> {
  return Object.fromEntries(game.players.map((p) => [p.id, totalFor(game, p.id)]))
}

/** Spieler sortiert nach Gesamtpunkten (absteigend), bei Gleichstand in Sitzreihenfolge */
export function ranking(game: Game): { player: Player; total: number }[] {
  const t = totals(game)
  return game.players
    .map((player) => ({ player, total: t[player.id] }))
    .sort((a, b) => b.total - a.total)
}

/**
 * Spielende: Hat nach einer Runde jemand das Ziel erreicht, gewinnt die höchste Punktzahl.
 * Bei Gleichstand an der Spitze wird weitergespielt.
 */
export function gameStatus(game: Game): GameStatus {
  if (game.rounds.length === 0) return { kind: 'playing' }
  const ranked = ranking(game)
  const top = ranked[0].total
  if (top < game.target) return { kind: 'playing' }
  const leaders = ranked.filter((r) => r.total === top).map((r) => r.player)
  return leaders.length === 1 ? { kind: 'finished', winner: leaders[0] } : { kind: 'tie', leaders }
}

// ---------- Reducer ----------

export type GameAction =
  | { type: 'start'; names: string[]; target: number }
  | { type: 'addRound'; round: Round }
  | { type: 'editRound'; index: number; round: Round }
  | { type: 'undoRound' }
  | { type: 'rematch' }
  | { type: 'reset' }
  | { type: 'addPlayer'; name: string }
  | { type: 'renamePlayer'; id: string; name: string }
  | { type: 'removePlayer'; id: string }
  | { type: 'movePlayer'; id: string; dir: -1 | 1 }

export function gameReducer(state: Game | null, action: GameAction): Game | null {
  switch (action.type) {
    case 'start':
      return createGame(action.names, action.target)
    case 'reset':
      return null
  }
  if (!state) return state
  switch (action.type) {
    case 'addRound':
      return { ...state, rounds: [...state.rounds, action.round] }
    case 'editRound':
      return {
        ...state,
        rounds: state.rounds.map((r, i) => (i === action.index ? action.round : r)),
      }
    case 'undoRound':
      return { ...state, rounds: state.rounds.slice(0, -1) }
    case 'rematch':
      return { ...state, id: newId(), createdAt: Date.now(), rounds: [] }
    case 'addPlayer': {
      // Neue Spieler steigen mit 0 Punkten ein; für vergangene Runden gibt es keinen Eintrag
      const name = action.name.trim()
      if (!name) return state
      return { ...state, players: [...state.players, { id: newId(), name }] }
    }
    case 'renamePlayer': {
      const name = action.name.trim()
      if (!name) return state
      return { ...state, players: state.players.map((p) => (p.id === action.id ? { ...p, name } : p)) }
    }
    case 'removePlayer':
      // Rundendaten bleiben erhalten, zählen aber nicht mehr (Spieler taucht nirgends mehr auf)
      if (state.players.length <= 2) return state
      return { ...state, players: state.players.filter((p) => p.id !== action.id) }
    case 'movePlayer': {
      const i = state.players.findIndex((p) => p.id === action.id)
      const j = i + action.dir
      if (i === -1 || j < 0 || j >= state.players.length) return state
      const players = [...state.players]
      ;[players[i], players[j]] = [players[j], players[i]]
      return { ...state, players }
    }
  }
}
