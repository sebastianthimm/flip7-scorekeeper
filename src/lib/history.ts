import { gameStatus, type Game } from './game'

/** A finished game in the history */
export interface ArchivedGame extends Game {
  finishedAt: number
  winnerId: string
}

const KEY = 'flip7.history.v1'

/** Players are merged across games by their (case-insensitive) name */
export const playerKey = (name: string) => name.trim().toLocaleLowerCase('de')

/**
 * Removes a player (by name key) from all saved games, including their round scores.
 * If they won a game, winnerId stays (the win is not reassigned).
 * Games without remaining players are dropped.
 */
export function removePlayerFromHistory(history: ArchivedGame[], key: string): ArchivedGame[] {
  return history
    .map((game) => {
      const removed = new Set(game.players.filter((p) => playerKey(p.name) === key).map((p) => p.id))
      if (removed.size === 0) return game
      return {
        ...game,
        players: game.players.filter((p) => !removed.has(p.id)),
        rounds: game.rounds.map((r) => Object.fromEntries(Object.entries(r).filter(([id]) => !removed.has(id)))),
      }
    })
    .filter((game) => game.players.length > 0)
}

export function loadHistory(): ArchivedGame[] {
  try {
    const raw = localStorage.getItem(KEY)
    const list = raw ? (JSON.parse(raw) as ArchivedGame[]) : []
    return Array.isArray(list) ? list : []
  } catch {
    return []
  }
}

export function saveHistory(list: ArchivedGame[]): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(list))
  } catch {
    // ignore – history is optional
  }
}

const sameContent = (a: Game, b: Game) =>
  a.target === b.target &&
  JSON.stringify(a.players) === JSON.stringify(b.players) &&
  JSON.stringify(a.rounds) === JSON.stringify(b.rounds)

/**
 * Keeps the history in sync with the current game:
 * - finished game → add or update it (e.g. after correcting the last round)
 * - not (or no longer) finished → remove it (e.g. after "Delete last round")
 * Returns the same array reference if nothing changes.
 */
export function syncHistory(history: ArchivedGame[], game: Game | null, now = Date.now()): ArchivedGame[] {
  if (!game) return history
  const status = gameStatus(game)
  const idx = history.findIndex((g) => g.id === game.id)

  if (status.kind !== 'finished') {
    return idx === -1 ? history : history.filter((g) => g.id !== game.id)
  }

  const existing = history[idx]
  if (existing && existing.winnerId === status.winner.id && sameContent(existing, game)) return history

  const entry: ArchivedGame = { ...game, finishedAt: existing?.finishedAt ?? now, winnerId: status.winner.id }
  return idx === -1 ? [...history, entry] : history.map((g, i) => (i === idx ? entry : g))
}
