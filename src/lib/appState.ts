import { gameReducer, type Game, type GameAction } from './game'
import { loadHistory, removePlayerFromHistory, syncHistory, type ArchivedGame } from './history'
import { loadGame } from './storage'

export interface AppState {
  game: Game | null
  history: ArchivedGame[]
}

export type AppAction =
  | GameAction
  | { type: 'deleteArchived'; id: string }
  | { type: 'deleteHistoryPlayer'; key: string }
  | { type: 'clearHistory' }

export function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'deleteArchived':
      return { ...state, history: state.history.filter((g) => g.id !== action.id) }
    case 'deleteHistoryPlayer':
      return { ...state, history: removePlayerFromHistory(state.history, action.key) }
    case 'clearHistory':
      return { ...state, history: [] }
    default: {
      const game = gameReducer(state.game, action)
      // Finished games are added to the history automatically (and updated after corrections)
      return { game, history: syncHistory(state.history, game) }
    }
  }
}

/** Don't re-sync on startup – otherwise a deleted but still open finished game would come back */
export const loadAppState = (): AppState => ({ game: loadGame(), history: loadHistory() })
