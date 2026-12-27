import type { Messages } from './en'

/**
 * Polski. Liczba mnoga wg CLDR: one (1), few (2–4, 22–24 …), many (0, 5–21, 25 …), other (ułamki).
 */
export const pl: Messages = {
  // Aplikacja
  'app.title': 'Flip 7 · Licznik punktów',
  'app.subtitle': 'Licznik punktów',

  // Wspólne
  'common.back': 'Wstecz',
  'common.cancel': 'Anuluj',
  'common.save': 'Zapisz',
  'common.close': 'Zamknij',
  'common.moveUp': 'W górę',
  'common.moveDown': 'W dół',
  'common.cannotUndo': 'Tej operacji nie można cofnąć.',

  // Nawigacja i menu
  'nav.menu': 'Menu',
  'nav.history': 'Historia i statystyki',
  'nav.historyShort': 'Statystyki',
  'nav.settings': 'Ustawienia',
  'menu.endGame': 'Zakończ grę / Nowa gra',
  'menu.confirmEndGame': 'Zakończyć bieżącą grę?',

  // Przygotowanie gry
  'setup.players': 'Gracze',
  'setup.playerPlaceholder': 'Gracz {n}',
  'setup.removePlayer': 'Usuń gracza',
  'setup.addPlayer': '+ Dodaj gracza',
  'setup.target': 'Cel punktowy',
  'setup.start': 'Rozpocznij grę',
  'setup.minPlayers': 'Wpisz co najmniej 2 graczy',

  // Tablica wyników
  'board.round': 'Runda {n}',
  'board.target': 'Cel: {target} pkt',
  'board.tie': 'Remis na prowadzeniu ({names}) – jeszcze jedna runda!',
  'board.rounds': 'Rundy',
  'board.undo': 'Usuń ostatnią rundę',
  'board.confirmUndo': 'Usunąć rundę {n}?',
  'board.editHint': 'Dotknij rundy (R1, R2 …), aby ją poprawić.',
  'board.addRound': 'Wpisz rundę {n}',
  'round.short': 'R{n}',

  // Tabela rund
  'table.player': 'Gracz',
  'table.editRound': 'Edytuj rundę',

  // Wpisywanie rundy
  'entry.editTitle': 'Edytuj rundę {n}',
  'entry.modeCards': 'Karty',
  'entry.modeNumber': 'Liczba',
  'entry.numberCards': 'Karty z liczbami ({count}/{max})',
  'entry.bonusCards': 'Karty modyfikatorów',
  'entry.roundPoints': 'Punkty w tej rundzie',
  'entry.bust': 'Bust',
  'entry.busted': '✗ BUST',
  'entry.reset': 'Wyczyść',
  'entry.flip7Bonus': 'FLIP 7! +15',
  'entry.saveRound': 'Zapisz rundę ✓',
  'entry.next': 'Dalej: {name} →',
  'entry.confirmEmpty':
    'Nic nie wpisano dla: {names}.\n\nZapisać mimo to z 0 punktami?\n(Anuluj przechodzi do pierwszego brakującego gracza)',

  // Zwycięzca
  'winner.afterRounds': {
    one: 'wygrywa po {count} rundzie!',
    few: 'wygrywa po {count} rundach!',
    many: 'wygrywa po {count} rundach!',
    other: 'wygrywa po {count} rundach!',
  },
  'winner.rematch': 'Zagraj ponownie w tym składzie',
  'winner.newGame': 'Nowa gra',
  'winner.viewStats': 'Zobacz statystyki',
  'winner.fixLastRound': 'Popraw ostatnią rundę',

  // Wykres
  'chart.title': 'Przebieg punktów',
  'chart.aria': {
    one: 'Przebieg punktów w {count} rundzie',
    few: 'Przebieg punktów w {count} rundach',
    many: 'Przebieg punktów w {count} rundach',
    other: 'Przebieg punktów w {count} rundach',
  },
  'chart.target': 'Cel {target}',
  'chart.start': 'Start',
  'chart.afterRound': 'Po rundzie {n}',

  // Historia
  'history.tabStats': 'Statystyki',
  'history.tabGames': 'Gry ({count})',
  'history.empty': 'Brak zakończonych gier.',
  'history.emptyHint': 'Gdy gra wyłoni zwycięzcę, pojawi się tutaj.',
  'history.deletedPlayer': '(usunięty)',
  'history.gameMeta': {
    one: '{count} runda · Cel {target}',
    few: '{count} rundy · Cel {target}',
    many: '{count} rund · Cel {target}',
    other: '{count} rundy · Cel {target}',
  },
  'history.gameOf': 'Gra z {date}',
  'history.winnerDeleted': 'Zwycięzca tej gry został usunięty z historii.',
  'history.deleteGame': 'Usuń grę z historii',
  'history.confirmDeleteGame': 'Usunąć tę grę z historii?',
  'history.clear': 'Wyczyść całą historię',
  'history.confirmClear': 'Na pewno wyczyścić całą historię? Tej operacji nie można cofnąć.',

  // Statystyki
  'stats.games': 'Gry',
  'stats.rounds': 'Rundy',
  'stats.bestRound': 'Najlepsza runda',
  'stats.bestGame': 'Najlepsza gra',
  'stats.winsOf': {
    one: 'wygr. z {count} gry',
    few: 'wygr. z {count} gier',
    many: 'wygr. z {count} gier',
    other: 'wygr. z {count} gry',
  },
  'stats.avgPerRound': 'Śr. / runda',
  'stats.winRate': '% wygranych',
  'stats.busts': 'Bust',
  'stats.flip7s': 'Flip 7',
  'stats.deletePlayer': 'Usuń z historii',
  'stats.confirmDeletePlayer': 'Usunąć gracza {name} z historii?',
  'stats.confirmDeletePlayerGames': {
    one: '{name} zostanie usunięty(-a) z {count} gry.',
    few: '{name} zostanie usunięty(-a) z {count} gier.',
    many: '{name} zostanie usunięty(-a) z {count} gier.',
    other: '{name} zostanie usunięty(-a) z {count} gry.',
  },
  'stats.confirmDeletePlayerWins': 'Wygrane gry pozostaną, a jako zwycięzca pojawi się „(usunięty)”.',
  'stats.footnote':
    'Gracze są łączeni po imieniu. Flip 7 jest rozpoznawany tylko przy wpisywaniu kart.',

  // Edycja graczy
  'players.title': 'Edytuj graczy',
  'players.newPlaceholder': 'Nowy gracz',
  'players.add': '+ Dodaj',
  'players.name': 'Imię',
  'players.moveUp': 'Przesuń {name} w górę',
  'players.moveDown': 'Przesuń {name} w dół',
  'players.remove': 'Usuń: {name}',
  'players.confirmRemove': 'Usunąć gracza {name} z gry?',
  'players.confirmRemovePoints': 'Usunąć gracza {name} z gry? (Przepadnie {total} pkt)',
  'players.hint':
    'Nowi gracze zaczynają z 0 punktami. Usunięci gracze nie liczą się już do rankingu ani zwycięstwa. Kolejność określa kolejność wpisywania w każdej rundzie.',

  // Ustawienia
  'settings.language': 'Język',
  'settings.languageAuto': 'Automatycznie ({language})',
  'settings.appearance': 'Wygląd',
  'settings.themeDark': '🌙 Ciemny',
  'settings.themeLight': '☀️ Jasny',
  'settings.themeSystem': '⚙️ Systemowy',
  'settings.input': 'Wprowadzanie',
  'settings.vibration': 'Wibracja przy dotknięciu',
  'settings.vibrationUnavailable': 'Niedostępne w tej przeglądarce (np. iPhone lub Firefox)',
  'settings.vibrationTest': 'Testuj wibrację',
  'settings.vibrationTestOk':
    'Wysłano wibrację. Nic nie czujesz? Sprawdź w ustawieniach Androida „Dźwięk i wibracje” → „Wibracja przy dotknięciu” / „Reakcja haptyczna”, a także oszczędzanie baterii i tryb Nie przeszkadzać.',
  'settings.vibrationTestBlocked':
    'Przeglądarka odrzuciła wibrację. Sprawdź oszczędzanie baterii i tryb Nie przeszkadzać albo otwórz aplikację w Chrome.',
  'settings.vibrationTestUnsupported':
    'Twoja przeglądarka nie obsługuje wibracji. Na Androidzie działa ona w Chrome i Samsung Internet.',

  // Wybór języka
  'language.auto': 'automatycznie',
  'language.useDevice': 'Użyj języka urządzenia ({language})',

  // Instalacja
  'install.cta': 'Dodaj do ekranu głównego',
  'install.ctaHint': 'Jako aplikacja z własną ikoną, działa też offline',
  'install.title': 'Zainstaluj jako aplikację',
  'install.iosIntro': 'Na iPhonie/iPadzie zrobisz to przez menu Udostępnij (Safari, Chrome lub Edge):',
  'install.iosStep1': 'Dotknij **przycisku Udostępnij** (□ ze strzałką ↑) na dole (lub w prawym górnym rogu)',
  'install.iosStep2': 'Przewiń w dół i wybierz **„Do ekranu początkowego”**',
  'install.iosStep3': 'Dotknij **„Dodaj”** w prawym górnym rogu',
  'install.androidIntro': 'Twoja przeglądarka nie oferuje bezpośredniego okna. Zrób to ręcznie:',
  'install.androidStep1': 'Otwórz **menu przeglądarki ⋮** w prawym górnym rogu',
  'install.androidStep2': 'Wybierz **„Zainstaluj aplikację”** lub **„Dodaj do ekranu głównego”**',
  'install.androidStep3': 'Potwierdź – ikona Flip 7 pojawi się na ekranie głównym',
  'install.desktopIntro': 'Na komputerze (Chrome lub Edge):',
  'install.desktopStep1': 'Kliknij **ikonę instalacji** (ekran ze strzałką ↓) po prawej stronie paska adresu',
  'install.desktopStep2': 'Lub: menu przeglądarki → **„Zainstaluj aplikację”** / **„Przesyłaj, zapisz i udostępnij” → „Zainstaluj”**',
  'install.outro': 'Potem aplikacja uruchamia się na pełnym ekranie z własnej ikony i działa offline.',

  // About
  'about.title': 'O aplikacji',
  'about.version': 'Wersja {version}',
  'about.sourceCode': 'Kod źródłowy na GitHubie',
  'about.feedback': 'Zgłoś problem lub popraw tłumaczenie',
  'about.license': 'Open source na licencji MIT',
  'about.privacy': 'Bez konta i bez śledzenia – Twoje dane zostają na Twoim urządzeniu.',
  'about.disclaimer': 'Nieoficjalny projekt fanowski, niezwiązany z The Op Games.',
}
