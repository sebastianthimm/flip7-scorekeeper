import { gameStatus, type Game } from './game'

/** Ein abgeschlossenes Spiel im Verlauf */
export interface ArchivedGame extends Game {
  finishedAt: number
  winnerId: string
}

const KEY = 'flip7.history.v1'

/** Spieler werden über ihren Namen (ohne Groß-/Kleinschreibung) über Spiele hinweg zusammengefasst */
export const playerKey = (name: string) => name.trim().toLocaleLowerCase('de')

/**
 * Entfernt einen Spieler (per Namensschlüssel) aus allen gespeicherten Spielen, inkl. seiner Rundenwerte.
 * Hat er ein Spiel gewonnen, bleibt winnerId stehen (Sieg wird nicht umverteilt).
 * Spiele ohne verbleibende Spieler fallen weg.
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
    // ignorieren – Verlauf ist optional
  }
}

const sameContent = (a: Game, b: Game) =>
  a.target === b.target &&
  JSON.stringify(a.players) === JSON.stringify(b.players) &&
  JSON.stringify(a.rounds) === JSON.stringify(b.rounds)

/**
 * Hält den Verlauf mit dem aktuellen Spiel synchron:
 * - beendetes Spiel → eintragen bzw. aktualisieren (z. B. nach Korrektur der letzten Runde)
 * - nicht (mehr) beendet → wieder austragen (z. B. nach "Letzte Runde löschen")
 * Gibt dieselbe Array-Referenz zurück, wenn sich nichts ändert.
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
