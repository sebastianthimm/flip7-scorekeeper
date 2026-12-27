import { totalFor } from './game'
import type { ArchivedGame } from './history'

export interface PlayerStats {
  /** Anzeigename (zuletzt verwendete Schreibweise) */
  name: string
  games: number
  wins: number
  rounds: number
  points: number
  avgPerRound: number
  busts: number
  flip7s: number
  bestRound: number
  bestGame: number
}

/** Spieler werden über ihren Namen (ohne Groß-/Kleinschreibung) über Spiele hinweg zusammengefasst */
export const playerKey = (name: string) => name.trim().toLocaleLowerCase('de')

export function playerStats(history: ArchivedGame[]): PlayerStats[] {
  const byKey = new Map<string, PlayerStats>()
  const sorted = [...history].sort((a, b) => a.finishedAt - b.finishedAt)

  for (const game of sorted) {
    for (const player of game.players) {
      const key = playerKey(player.name)
      const s =
        byKey.get(key) ??
        ({ name: player.name, games: 0, wins: 0, rounds: 0, points: 0, avgPerRound: 0, busts: 0, flip7s: 0, bestRound: 0, bestGame: 0 } satisfies PlayerStats)
      s.name = player.name
      s.games++
      if (game.winnerId === player.id) s.wins++
      s.bestGame = Math.max(s.bestGame, totalFor(game, player.id))
      for (const round of game.rounds) {
        const r = round[player.id]
        if (!r) continue // Spieler war in dieser Runde noch nicht dabei
        s.rounds++
        s.points += r.points
        if (r.busted) s.busts++
        if (r.flip7) s.flip7s++
        s.bestRound = Math.max(s.bestRound, r.points)
      }
      byKey.set(key, s)
    }
  }

  return [...byKey.values()]
    .map((s) => ({ ...s, avgPerRound: s.rounds ? s.points / s.rounds : 0 }))
    .sort((a, b) => b.wins - a.wins || b.wins / b.games - a.wins / a.games || b.avgPerRound - a.avgPerRound)
}

export interface Records {
  games: number
  rounds: number
  bestRound?: { name: string; points: number }
  bestGame?: { name: string; points: number }
}

export function records(history: ArchivedGame[]): Records {
  const rec: Records = { games: history.length, rounds: 0 }
  for (const game of history) {
    rec.rounds += game.rounds.length
    for (const p of game.players) {
      const total = totalFor(game, p.id)
      if (!rec.bestGame || total > rec.bestGame.points) rec.bestGame = { name: p.name, points: total }
      for (const round of game.rounds) {
        const pts = round[p.id]?.points ?? 0
        if (!rec.bestRound || pts > rec.bestRound.points) rec.bestRound = { name: p.name, points: pts }
      }
    }
  }
  return rec
}
