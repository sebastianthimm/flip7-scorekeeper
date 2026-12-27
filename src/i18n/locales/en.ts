import type { Plural } from '../types'

/**
 * English – reference locale. Every other locale must provide exactly these keys
 * (enforced by the `Messages` type and src/i18n/i18n.test.ts).
 *
 * - `{name}` placeholders are replaced at runtime – keep them unchanged.
 * - Plural entries ({ one, other, … }) use the key `count`; add the CLDR forms
 *   your language needs (zero, one, two, few, many, other).
 * - `**text**` renders bold (only used in install instructions).
 */
export const en = {
  // App
  'app.title': 'Flip 7 · Scorekeeper',
  'app.subtitle': 'Scorekeeper',

  // Common
  'common.back': 'Back',
  'common.cancel': 'Cancel',
  'common.save': 'Save',
  'common.close': 'Close',
  'common.moveUp': 'Move up',
  'common.moveDown': 'Move down',
  'common.cannotUndo': 'This cannot be undone.',

  // Navigation & menu
  'nav.menu': 'Menu',
  'nav.history': 'History & stats',
  'nav.historyShort': 'Stats',
  'nav.settings': 'Settings',
  'menu.endGame': 'End game / New game',
  'menu.confirmEndGame': 'End the current game?',

  // Setup
  'setup.players': 'Players',
  'setup.playerPlaceholder': 'Player {n}',
  'setup.removePlayer': 'Remove player',
  'setup.addPlayer': '+ Add player',
  'setup.target': 'Target score',
  'setup.start': 'Start game',
  'setup.minPlayers': 'Enter at least 2 players',

  // Scoreboard
  'board.round': 'Round {n}',
  'board.target': 'Target: {target} points',
  'board.tie': "It's a tie at the top ({names}) – one more round!",
  'board.rounds': 'Rounds',
  'board.undo': 'Delete last round',
  'board.confirmUndo': 'Delete round {n}?',
  'board.editHint': 'Tap a round (R1, R2 …) to correct it.',
  'board.addRound': 'Enter round {n}',
  'round.short': 'R{n}',

  // Round table
  'table.player': 'Player',
  'table.editRound': 'Edit round',

  // Round entry
  'entry.editTitle': 'Edit round {n}',
  'entry.modeCards': 'Cards',
  'entry.modeNumber': 'Number',
  'entry.numberCards': 'Number cards ({count}/{max})',
  'entry.bonusCards': 'Modifier cards',
  'entry.roundPoints': 'Points this round',
  'entry.bust': 'Bust',
  'entry.busted': '✗ BUST',
  'entry.reset': 'Reset',
  'entry.flip7Bonus': 'FLIP 7! +15',
  'entry.saveRound': 'Save round ✓',
  'entry.next': 'Next: {name} →',
  'entry.confirmEmpty':
    'Nothing was entered for {names}.\n\nSave with 0 points anyway?\n(Cancel jumps to the first missing player)',

  // Winner
  'winner.afterRounds': { one: 'wins after {count} round!', other: 'wins after {count} rounds!' } satisfies Plural,
  'winner.rematch': 'Play again with same players',
  'winner.newGame': 'New game',
  'winner.viewStats': 'View stats',
  'winner.fixLastRound': 'Correct last round',

  // Chart
  'chart.title': 'Score progress',
  'chart.aria': { one: 'Score progress over {count} round', other: 'Score progress over {count} rounds' } satisfies Plural,
  'chart.target': 'Target {target}',
  'chart.start': 'Start',
  'chart.afterRound': 'After round {n}',

  // History
  'history.tabStats': 'Stats',
  'history.tabGames': 'Games ({count})',
  'history.empty': 'No finished games yet.',
  'history.emptyHint': 'As soon as a game has a winner, it shows up here.',
  'history.deletedPlayer': '(deleted)',
  'history.gameMeta': {
    one: '{count} round · Target {target}',
    other: '{count} rounds · Target {target}',
  } satisfies Plural,
  'history.gameOf': 'Game of {date}',
  'history.winnerDeleted': 'The winner of this game was deleted from the history.',
  'history.deleteGame': 'Delete game from history',
  'history.confirmDeleteGame': 'Delete this game from the history?',
  'history.clear': 'Clear entire history',
  'history.confirmClear': 'Really clear the entire history? This cannot be undone.',

  // Stats
  'stats.games': 'Games',
  'stats.rounds': 'Rounds',
  'stats.bestRound': 'Best round',
  'stats.bestGame': 'Best game',
  'stats.winsOf': { one: 'of {count} game won', other: 'of {count} games won' } satisfies Plural,
  'stats.avgPerRound': 'Avg / round',
  'stats.winRate': 'Win rate',
  'stats.busts': 'Bust',
  'stats.flip7s': 'Flip 7',
  'stats.deletePlayer': 'Delete from history',
  'stats.confirmDeletePlayer': 'Delete {name} from the history?',
  'stats.confirmDeletePlayerGames': {
    one: '{name} will be removed from {count} game.',
    other: '{name} will be removed from {count} games.',
  } satisfies Plural,
  'stats.confirmDeletePlayerWins': 'Games they won are kept, with the winner shown as “(deleted)”.',
  'stats.footnote': 'Players are matched by name. Flip 7 is only detected when entering cards.',

  // Players sheet
  'players.title': 'Edit players',
  'players.newPlaceholder': 'New player',
  'players.add': '+ Add',
  'players.name': 'Name',
  'players.moveUp': 'Move {name} up',
  'players.moveDown': 'Move {name} down',
  'players.remove': 'Remove {name}',
  'players.confirmRemove': 'Remove {name} from the game?',
  'players.confirmRemovePoints': 'Remove {name} from the game? ({total} points will be lost)',
  'players.hint':
    'New players start with 0 points. Removed players no longer count for ranking and winning. The order sets the input order of each round.',

  // Settings
  'settings.language': 'Language',
  'settings.languageAuto': 'Automatic ({language})',
  'settings.appearance': 'Appearance',
  'settings.themeDark': '🌙 Dark',
  'settings.themeLight': '☀️ Light',
  'settings.themeSystem': '⚙️ System',
  'settings.input': 'Input',
  'settings.vibration': 'Vibrate on tap',
  'settings.vibrationUnavailable': 'Not available in this browser (e.g. iPhone or Firefox)',
  'settings.vibrationTest': 'Test vibration',
  'settings.vibrationTestOk':
    'Vibration sent. Feel nothing? Check your Android settings under “Sound & vibration” → “Touch vibration” / “Haptic feedback”, as well as battery saver and Do Not Disturb.',
  'settings.vibrationTestBlocked':
    'The browser rejected the vibration. Check battery saver and Do Not Disturb, or open the app in Chrome.',
  'settings.vibrationTestUnsupported':
    "Your browser doesn't support vibration. On Android it works in Chrome and Samsung Internet.",

  // Language picker
  'language.auto': 'automatic',
  'language.useDevice': 'Use device language ({language})',

  // Install
  'install.cta': 'Add to home screen',
  'install.ctaHint': 'As an app with its own icon, works offline',
  'install.title': 'Install as app',
  'install.iosIntro': 'On iPhone/iPad, use the share menu (Safari, Chrome or Edge):',
  'install.iosStep1': 'Tap the **Share button** (□ with ↑) at the bottom (or top right)',
  'install.iosStep2': 'Scroll down and choose **“Add to Home Screen”**',
  'install.iosStep3': 'Tap **“Add”** in the top right',
  'install.androidIntro': "Your browser doesn't offer a direct dialog. Here's how to do it manually:",
  'install.androidStep1': 'Open the **browser menu ⋮** in the top right',
  'install.androidStep2': 'Choose **“Install app”** or **“Add to Home screen”**',
  'install.androidStep3': 'Confirm – the Flip 7 icon appears on your home screen',
  'install.desktopIntro': 'On a computer (Chrome or Edge):',
  'install.desktopStep1': 'Click the **install icon** (screen with ↓) on the right of the address bar',
  'install.desktopStep2': 'Or: browser menu → **“Install app”** / **“Cast, save and share” → “Install”**',
  'install.outro': 'Afterwards the app launches full-screen from its own icon and works offline.',

  // About
  'about.title': 'About',
  'about.version': 'Version {version}',
  'about.sourceCode': 'Source code on GitHub',
  'about.feedback': 'Report a problem or improve a translation',
  'about.license': 'Open source under the MIT license',
  'about.privacy': 'No account, no tracking – your data stays on your device.',
  'about.disclaimer': 'Unofficial fan project, not affiliated with The Op Games.',
} as const

export type MessageKey = keyof typeof en

/** Shape every locale must implement: same keys, strings stay strings, plurals stay plurals */
export type Messages = { [K in MessageKey]: (typeof en)[K] extends string ? string : Plural }
