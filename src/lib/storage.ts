import type { Game } from './game'

const KEY = 'flip7.game.v1'

export function loadGame(): Game | null {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return null
    const game = JSON.parse(raw) as Game
    return Array.isArray(game?.players) && Array.isArray(game?.rounds) ? game : null
  } catch {
    return null
  }
}

export function saveGame(game: Game | null): void {
  try {
    if (game) localStorage.setItem(KEY, JSON.stringify(game))
    else localStorage.removeItem(KEY)
  } catch {
    // Speicher voll oder deaktiviert – App funktioniert trotzdem, nur ohne Persistenz
  }
}
