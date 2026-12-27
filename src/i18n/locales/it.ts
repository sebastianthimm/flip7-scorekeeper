import type { Messages } from './en'

/** Italiano. Plurale CLDR: one (1), many (grandi numeri tondi), other. "round" è invariabile. */
export const it: Messages = {
  // App
  'app.title': 'Flip 7 · Segnapunti',
  'app.subtitle': 'Segnapunti',

  // Comune
  'common.back': 'Indietro',
  'common.cancel': 'Annulla',
  'common.save': 'Salva',
  'common.close': 'Chiudi',
  'common.moveUp': 'Sposta su',
  'common.moveDown': 'Sposta giù',
  'common.cannotUndo': 'Questa azione non si può annullare.',

  // Navigazione e menu
  'nav.menu': 'Menu',
  'nav.history': 'Cronologia e statistiche',
  'nav.historyShort': 'Statistiche',
  'nav.settings': 'Impostazioni',
  'menu.endGame': 'Termina partita / Nuova partita',
  'menu.confirmEndGame': 'Terminare la partita in corso?',

  // Preparazione
  'setup.players': 'Giocatori',
  'setup.playerPlaceholder': 'Giocatore {n}',
  'setup.removePlayer': 'Rimuovi giocatore',
  'setup.addPlayer': '+ Aggiungi giocatore',
  'setup.target': 'Punteggio da raggiungere',
  'setup.start': 'Inizia partita',
  'setup.minPlayers': 'Inserisci almeno 2 giocatori',

  // Tabellone
  'board.round': 'Round {n}',
  'board.target': 'Obiettivo: {target} punti',
  'board.tie': 'Pareggio in testa ({names}) – ancora un round!',
  'board.rounds': 'Round',
  'board.undo': 'Elimina ultimo round',
  'board.confirmUndo': 'Eliminare il round {n}?',
  'board.editHint': 'Tocca un round (R1, R2 …) per correggerlo.',
  'board.addRound': 'Inserisci round {n}',
  'round.short': 'R{n}',

  // Tabella dei round
  'table.player': 'Giocatore',
  'table.editRound': 'Modifica round',

  // Inserimento round
  'entry.editTitle': 'Modifica round {n}',
  'entry.modeCards': 'Carte',
  'entry.modeNumber': 'Numero',
  'entry.numberCards': 'Carte numero ({count}/{max})',
  'entry.bonusCards': 'Carte modificatore',
  'entry.roundPoints': 'Punti di questo round',
  'entry.bust': 'Bust',
  'entry.busted': '✗ BUST',
  'entry.reset': 'Azzera',
  'entry.flip7Bonus': 'FLIP 7! +15',
  'entry.saveRound': 'Salva round ✓',
  'entry.next': 'Avanti: {name} →',
  'entry.confirmEmpty':
    'Non è stato inserito nulla per {names}.\n\nSalvare comunque con 0 punti?\n(Annulla torna al primo giocatore mancante)',

  // Vincitore
  'winner.afterRounds': {
    one: 'vince dopo {count} round!',
    many: 'vince dopo {count} round!',
    other: 'vince dopo {count} round!',
  },
  'winner.rematch': 'Gioca ancora con gli stessi',
  'winner.newGame': 'Nuova partita',
  'winner.viewStats': 'Vedi statistiche',
  'winner.fixLastRound': 'Correggi ultimo round',

  // Grafico
  'chart.title': 'Andamento dei punti',
  'chart.aria': {
    one: 'Andamento dei punti in {count} round',
    many: 'Andamento dei punti in {count} round',
    other: 'Andamento dei punti in {count} round',
  },
  'chart.target': 'Obiettivo {target}',
  'chart.start': 'Inizio',
  'chart.afterRound': 'Dopo il round {n}',

  // Cronologia
  'history.tabStats': 'Statistiche',
  'history.tabGames': 'Partite ({count})',
  'history.empty': 'Ancora nessuna partita conclusa.',
  'history.emptyHint': 'Non appena una partita ha un vincitore, comparirà qui.',
  'history.deletedPlayer': '(eliminato)',
  'history.gameMeta': {
    one: '{count} round · Obiettivo {target}',
    many: '{count} round · Obiettivo {target}',
    other: '{count} round · Obiettivo {target}',
  },
  'history.gameOf': 'Partita del {date}',
  'history.winnerDeleted': 'Il vincitore di questa partita è stato eliminato dalla cronologia.',
  'history.deleteGame': 'Elimina partita dalla cronologia',
  'history.confirmDeleteGame': 'Eliminare questa partita dalla cronologia?',
  'history.clear': 'Cancella tutta la cronologia',
  'history.confirmClear': 'Vuoi davvero cancellare tutta la cronologia? Questa azione non si può annullare.',

  // Statistiche
  'stats.games': 'Partite',
  'stats.rounds': 'Round',
  'stats.bestRound': 'Miglior round',
  'stats.bestGame': 'Miglior partita',
  'stats.winsOf': {
    one: 'su {count} partita vinta',
    many: 'su {count} partite vinte',
    other: 'su {count} partite vinte',
  },
  'stats.avgPerRound': 'Media / round',
  'stats.winRate': '% vittorie',
  'stats.busts': 'Bust',
  'stats.flip7s': 'Flip 7',
  'stats.deletePlayer': 'Elimina dalla cronologia',
  'stats.confirmDeletePlayer': 'Eliminare {name} dalla cronologia?',
  'stats.confirmDeletePlayerGames': {
    one: '{name} verrà rimosso/a da {count} partita.',
    many: '{name} verrà rimosso/a da {count} partite.',
    other: '{name} verrà rimosso/a da {count} partite.',
  },
  'stats.confirmDeletePlayerWins': 'Le partite vinte restano salvate, con «(eliminato)» come vincitore.',
  'stats.footnote':
    'I giocatori vengono raggruppati per nome. Il Flip 7 viene rilevato solo inserendo le carte.',

  // Modifica giocatori
  'players.title': 'Modifica giocatori',
  'players.newPlaceholder': 'Nuovo giocatore',
  'players.add': '+ Aggiungi',
  'players.name': 'Nome',
  'players.moveUp': 'Sposta su {name}',
  'players.moveDown': 'Sposta giù {name}',
  'players.remove': 'Rimuovi {name}',
  'players.confirmRemove': 'Rimuovere {name} dalla partita?',
  'players.confirmRemovePoints': 'Rimuovere {name} dalla partita? ({total} punti andranno persi)',
  'players.hint':
    'I nuovi giocatori partono da 0 punti. I giocatori rimossi non contano più per classifica e vittoria. L’ordine stabilisce l’ordine di inserimento di ogni round.',

  // Impostazioni
  'settings.language': 'Lingua',
  'settings.languageAuto': 'Automatica ({language})',
  'settings.appearance': 'Aspetto',
  'settings.themeDark': '🌙 Scuro',
  'settings.themeLight': '☀️ Chiaro',
  'settings.themeSystem': '⚙️ Sistema',
  'settings.input': 'Inserimento',
  'settings.vibration': 'Vibrazione al tocco',
  'settings.vibrationUnavailable': 'Non disponibile in questo browser (ad es. iPhone o Firefox)',
  'settings.vibrationTest': 'Prova vibrazione',
  'settings.vibrationTestOk':
    'Vibrazione inviata. Non senti nulla? Controlla nelle impostazioni di Android «Suoni e vibrazione» → «Vibrazione al tocco» / «Feedback aptico», oltre al risparmio energetico e alla modalità Non disturbare.',
  'settings.vibrationTestBlocked':
    'Il browser ha rifiutato la vibrazione. Controlla il risparmio energetico e la modalità Non disturbare, oppure apri l’app in Chrome.',
  'settings.vibrationTestUnsupported':
    'Il tuo browser non supporta la vibrazione. Su Android funziona in Chrome e Samsung Internet.',

  // Scelta della lingua
  'language.auto': 'automatica',
  'language.useDevice': 'Usa la lingua del dispositivo ({language})',

  // Installazione
  'install.cta': 'Aggiungi alla schermata Home',
  'install.ctaHint': 'Come app con la sua icona, anche offline',
  'install.title': 'Installa come app',
  'install.iosIntro': 'Su iPhone/iPad si fa dal menu Condividi (Safari, Chrome o Edge):',
  'install.iosStep1': 'Tocca il **pulsante Condividi** (□ con ↑) in basso (o in alto a destra)',
  'install.iosStep2': 'Scorri in basso e scegli **«Aggiungi alla schermata Home»**',
  'install.iosStep3': 'Tocca **«Aggiungi»** in alto a destra',
  'install.androidIntro': 'Il tuo browser non offre una finestra diretta. Ecco come fare a mano:',
  'install.androidStep1': 'Apri il **menu del browser ⋮** in alto a destra',
  'install.androidStep2': 'Scegli **«Installa app»** o **«Aggiungi a schermata Home»**',
  'install.androidStep3': 'Conferma: l’icona di Flip 7 compare nella schermata Home',
  'install.desktopIntro': 'Sul computer (Chrome o Edge):',
  'install.desktopStep1': 'Clicca sull’**icona di installazione** (schermo con ↓) a destra della barra degli indirizzi',
  'install.desktopStep2':
    'Oppure: menu del browser → **«Installa app»** / **«Trasmetti, salva e condividi» → «Installa»**',
  'install.outro': 'Poi l’app si apre a schermo intero dalla sua icona e funziona anche offline.',

  // About
  'about.title': 'Informazioni',
  'about.version': 'Versione {version}',
  'about.sourceCode': 'Codice sorgente su GitHub',
  'about.feedback': 'Segnala un problema o migliora una traduzione',
  'about.license': 'Open source con licenza MIT',
  'about.privacy': 'Nessun account, nessun tracciamento: i tuoi dati restano sul tuo dispositivo.',
  'about.disclaimer': 'Progetto amatoriale non ufficiale, non affiliato a The Op Games.',
}
