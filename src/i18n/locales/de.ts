import type { Messages } from './en'

/** Deutsch */
export const de: Messages = {
  // App
  'app.title': 'Flip 7 · Punkte',
  'app.subtitle': 'Punkte-Zähler',

  // Allgemein
  'common.back': 'Zurück',
  'common.cancel': 'Abbrechen',
  'common.save': 'Speichern',
  'common.close': 'Schließen',
  'common.moveUp': 'Nach oben',
  'common.moveDown': 'Nach unten',
  'common.cannotUndo': 'Das kann nicht rückgängig gemacht werden.',

  // Navigation & Menü
  'nav.menu': 'Menü',
  'nav.history': 'Verlauf & Statistik',
  'nav.historyShort': 'Statistik',
  'nav.settings': 'Einstellungen',
  'menu.endGame': 'Spiel beenden / Neues Spiel',
  'menu.confirmEndGame': 'Laufendes Spiel beenden?',

  // Setup
  'setup.players': 'Spieler',
  'setup.playerPlaceholder': 'Spieler {n}',
  'setup.removePlayer': 'Spieler entfernen',
  'setup.addPlayer': '+ Spieler hinzufügen',
  'setup.target': 'Zielpunktzahl',
  'setup.start': 'Spiel starten',
  'setup.minPlayers': 'Mindestens 2 Spieler eintragen',

  // Punktestand
  'board.round': 'Runde {n}',
  'board.target': 'Ziel: {target} Punkte',
  'board.tie': 'Gleichstand an der Spitze ({names}) – noch eine Runde!',
  'board.rounds': 'Runden',
  'board.undo': 'Letzte Runde löschen',
  'board.confirmUndo': 'Runde {n} löschen?',
  'board.editHint': 'Tippe auf eine Runde (R1, R2 …), um sie zu korrigieren.',
  'board.addRound': 'Runde {n} eintragen',
  'round.short': 'R{n}',

  // Rundentabelle
  'table.player': 'Spieler',
  'table.editRound': 'Runde bearbeiten',

  // Rundeneingabe
  'entry.editTitle': 'Runde {n} bearbeiten',
  'entry.modeCards': 'Karten',
  'entry.modeNumber': 'Zahl',
  'entry.numberCards': 'Zahlenkarten ({count}/{max})',
  'entry.bonusCards': 'Bonus-Karten',
  'entry.roundPoints': 'Punkte dieser Runde',
  'entry.bust': 'Bust',
  'entry.busted': '✗ BUST',
  'entry.reset': 'Zurücksetzen',
  'entry.flip7Bonus': 'FLIP 7! +15',
  'entry.saveRound': 'Runde speichern ✓',
  'entry.next': 'Weiter: {name} →',
  'entry.confirmEmpty':
    'Für {names} wurde nichts eingetragen.\n\nTrotzdem mit 0 Punkten speichern?\n(Abbrechen springt zum ersten fehlenden Spieler)',

  // Sieger
  'winner.afterRounds': { one: 'gewinnt nach {count} Runde!', other: 'gewinnt nach {count} Runden!' },
  'winner.rematch': 'Nochmal mit gleichen Spielern',
  'winner.newGame': 'Neues Spiel',
  'winner.viewStats': 'Statistik ansehen',
  'winner.fixLastRound': 'Letzte Runde korrigieren',

  // Diagramm
  'chart.title': 'Punkteverlauf',
  'chart.aria': { one: 'Punkteverlauf über {count} Runde', other: 'Punkteverlauf über {count} Runden' },
  'chart.target': 'Ziel {target}',
  'chart.start': 'Start',
  'chart.afterRound': 'Nach Runde {n}',

  // Verlauf
  'history.tabStats': 'Statistik',
  'history.tabGames': 'Spiele ({count})',
  'history.empty': 'Noch keine abgeschlossenen Spiele.',
  'history.emptyHint': 'Sobald ein Spiel einen Sieger hat, taucht es hier auf.',
  'history.deletedPlayer': '(gelöscht)',
  'history.gameMeta': { one: '{count} Runde · Ziel {target}', other: '{count} Runden · Ziel {target}' },
  'history.gameOf': 'Spiel vom {date}',
  'history.winnerDeleted': 'Der Sieger dieses Spiels wurde aus dem Verlauf gelöscht.',
  'history.deleteGame': 'Spiel aus Verlauf löschen',
  'history.confirmDeleteGame': 'Dieses Spiel aus dem Verlauf löschen?',
  'history.clear': 'Gesamten Verlauf löschen',
  'history.confirmClear': 'Wirklich den gesamten Verlauf löschen? Das kann nicht rückgängig gemacht werden.',

  // Statistik
  'stats.games': 'Spiele',
  'stats.rounds': 'Runden',
  'stats.bestRound': 'Beste Runde',
  'stats.bestGame': 'Bestes Spiel',
  'stats.winsOf': { one: 'von {count} Spiel gewonnen', other: 'von {count} Spielen gewonnen' },
  'stats.avgPerRound': 'Ø / Runde',
  'stats.winRate': 'Siegquote',
  'stats.busts': 'Bust',
  'stats.flip7s': 'Flip 7',
  'stats.deletePlayer': 'Aus Verlauf löschen',
  'stats.confirmDeletePlayer': '{name} aus dem Verlauf löschen?',
  'stats.confirmDeletePlayerGames': {
    one: '{name} wird aus {count} Spiel entfernt.',
    other: '{name} wird aus {count} Spielen entfernt.',
  },
  'stats.confirmDeletePlayerWins': 'Gewonnene Spiele bleiben erhalten, als Sieger steht dort „(gelöscht)“.',
  'stats.footnote': 'Spieler werden über ihren Namen zusammengefasst. Flip 7 wird nur bei Eingabe über Karten erkannt.',

  // Spieler bearbeiten
  'players.title': 'Spieler bearbeiten',
  'players.newPlaceholder': 'Neuer Spieler',
  'players.add': '+ Hinzufügen',
  'players.name': 'Name',
  'players.moveUp': '{name} nach oben',
  'players.moveDown': '{name} nach unten',
  'players.remove': '{name} entfernen',
  'players.confirmRemove': '{name} aus dem Spiel entfernen?',
  'players.confirmRemovePoints': '{name} aus dem Spiel entfernen? ({total} Punkte gehen verloren)',
  'players.hint':
    'Neue Spieler starten mit 0 Punkten. Entfernte Spieler zählen nicht mehr für Rangliste und Sieg. Die Reihenfolge bestimmt die Eingabe-Reihenfolge der Runden.',

  // Einstellungen
  'settings.language': 'Sprache',
  'settings.languageAuto': 'Automatisch ({language})',
  'settings.appearance': 'Darstellung',
  'settings.themeDark': '🌙 Dunkel',
  'settings.themeLight': '☀️ Hell',
  'settings.themeSystem': '⚙️ System',
  'settings.input': 'Eingabe',
  'settings.vibration': 'Vibration beim Antippen',
  'settings.vibrationUnavailable': 'In diesem Browser nicht verfügbar (z. B. iPhone oder Firefox)',
  'settings.vibrationTest': 'Vibration testen',
  'settings.vibrationTestOk':
    'Vibrationsbefehl gesendet. Spürst du nichts? Prüfe in den Android-Einstellungen „Ton & Vibration“ → „Vibration bei Berührung“ bzw. „Haptisches Feedback“, sowie Energiesparmodus und Nicht stören.',
  'settings.vibrationTestBlocked':
    'Der Browser hat die Vibration abgelehnt. Prüfe Energiesparmodus und Nicht stören, oder öffne die App in Chrome.',
  'settings.vibrationTestUnsupported':
    'Dein Browser unterstützt keine Vibration. Auf Android funktioniert sie in Chrome und Samsung Internet.',

  // Sprachauswahl
  'language.auto': 'automatisch',
  'language.useDevice': 'Gerätesprache verwenden ({language})',

  // Installation
  'install.cta': 'Zum Startbildschirm hinzufügen',
  'install.ctaHint': 'Als App mit eigenem Icon, auch offline',
  'install.title': 'Als App installieren',
  'install.iosIntro': 'Auf dem iPhone/iPad geht das über das Teilen-Menü (Safari, Chrome oder Edge):',
  'install.iosStep1': 'Unten (bzw. oben rechts) auf das **Teilen-Symbol** (□ mit ↑) tippen',
  'install.iosStep2': 'Nach unten scrollen und **„Zum Home-Bildschirm“** wählen',
  'install.iosStep3': 'Oben rechts auf **„Hinzufügen“** tippen',
  'install.androidIntro': 'Dein Browser bietet keinen direkten Dialog an. So geht es von Hand:',
  'install.androidStep1': 'Oben rechts das **Browser-Menü ⋮** öffnen',
  'install.androidStep2': '**„App installieren“** oder **„Zum Startbildschirm hinzufügen“** wählen',
  'install.androidStep3': 'Bestätigen – das Flip-7-Icon erscheint auf dem Startbildschirm',
  'install.desktopIntro': 'Am Computer (Chrome oder Edge):',
  'install.desktopStep1': 'In der Adressleiste rechts auf das **Installieren-Symbol** (Bildschirm mit ↓) klicken',
  'install.desktopStep2':
    'Oder: Browser-Menü → **„App installieren“** bzw. **„Streamen, speichern und teilen“ → „Installieren“**',
  'install.outro': 'Danach startet die App im Vollbild über ihr eigenes Icon und funktioniert auch offline.',

  // About
  'about.title': 'Über die App',
  'about.version': 'Version {version}',
  'about.sourceCode': 'Quellcode auf GitHub',
  'about.feedback': 'Problem melden oder Übersetzung verbessern',
  'about.license': 'Open Source unter MIT-Lizenz',
  'about.privacy': 'Kein Konto, kein Tracking – deine Daten bleiben auf deinem Gerät.',
  'about.disclaimer': 'Inoffizielles Fan-Projekt, nicht verbunden mit The Op Games.',
}
