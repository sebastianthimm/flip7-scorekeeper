import type { Messages } from './en'

/**
 * Українська. Множина за CLDR: one (1, 21, 31 …), few (2–4, 22–24 …), many (0, 5–20, 25 …), other (дроби).
 */
export const uk: Messages = {
  // Застосунок
  'app.title': 'Flip 7 · Лічильник очок',
  'app.subtitle': 'Лічильник очок',

  // Загальне
  'common.back': 'Назад',
  'common.cancel': 'Скасувати',
  'common.save': 'Зберегти',
  'common.close': 'Закрити',
  'common.moveUp': 'Вгору',
  'common.moveDown': 'Вниз',
  'common.cannotUndo': 'Цю дію не можна скасувати.',

  // Навігація та меню
  'nav.menu': 'Меню',
  'nav.history': 'Історія та статистика',
  'nav.historyShort': 'Статистика',
  'nav.settings': 'Налаштування',
  'menu.endGame': 'Завершити гру / Нова гра',
  'menu.confirmEndGame': 'Завершити поточну гру?',

  // Підготовка
  'setup.players': 'Гравці',
  'setup.playerPlaceholder': 'Гравець {n}',
  'setup.removePlayer': 'Видалити гравця',
  'setup.addPlayer': '+ Додати гравця',
  'setup.target': 'Цільова кількість очок',
  'setup.start': 'Почати гру',
  'setup.minPlayers': 'Введіть щонайменше 2 гравців',

  // Табло
  'board.round': 'Раунд {n}',
  'board.target': 'Ціль: {target} очок',
  'board.tie': 'Нічия на першому місці ({names}) – ще один раунд!',
  'board.rounds': 'Раунди',
  'board.undo': 'Видалити останній раунд',
  'board.confirmUndo': 'Видалити раунд {n}?',
  'board.editHint': 'Торкніться раунду (Р1, Р2 …), щоб виправити його.',
  'board.addRound': 'Записати раунд {n}',
  'round.short': 'Р{n}',

  // Таблиця раундів
  'table.player': 'Гравець',
  'table.editRound': 'Редагувати раунд',

  // Введення раунду
  'entry.editTitle': 'Редагувати раунд {n}',
  'entry.modeCards': 'Карти',
  'entry.modeNumber': 'Число',
  'entry.numberCards': 'Карти з числами ({count}/{max})',
  'entry.bonusCards': 'Карти-модифікатори',
  'entry.roundPoints': 'Очки за цей раунд',
  'entry.bust': 'Bust',
  'entry.busted': '✗ BUST',
  'entry.reset': 'Скинути',
  'entry.flip7Bonus': 'FLIP 7! +15',
  'entry.saveRound': 'Зберегти раунд ✓',
  'entry.next': 'Далі: {name} →',
  'entry.confirmEmpty':
    'Для {names} нічого не введено.\n\nВсе одно зберегти з 0 очок?\n(«Скасувати» перейде до першого гравця без запису)',

  // Переможець
  'winner.afterRounds': {
    one: 'перемагає після {count} раунду!',
    few: 'перемагає після {count} раундів!',
    many: 'перемагає після {count} раундів!',
    other: 'перемагає після {count} раунду!',
  },
  'winner.rematch': 'Зіграти ще раз тим самим складом',
  'winner.newGame': 'Нова гра',
  'winner.viewStats': 'Переглянути статистику',
  'winner.fixLastRound': 'Виправити останній раунд',

  // Графік
  'chart.title': 'Динаміка очок',
  'chart.aria': {
    one: 'Динаміка очок за {count} раунд',
    few: 'Динаміка очок за {count} раунди',
    many: 'Динаміка очок за {count} раундів',
    other: 'Динаміка очок за {count} раунду',
  },
  'chart.target': 'Ціль {target}',
  'chart.start': 'Старт',
  'chart.afterRound': 'Після раунду {n}',

  // Історія
  'history.tabStats': 'Статистика',
  'history.tabGames': 'Ігри ({count})',
  'history.empty': 'Ще немає завершених ігор.',
  'history.emptyHint': 'Щойно в грі з’явиться переможець, вона з’явиться тут.',
  'history.deletedPlayer': '(видалено)',
  'history.gameMeta': {
    one: '{count} раунд · Ціль {target}',
    few: '{count} раунди · Ціль {target}',
    many: '{count} раундів · Ціль {target}',
    other: '{count} раунду · Ціль {target}',
  },
  'history.gameOf': 'Гра від {date}',
  'history.winnerDeleted': 'Переможця цієї гри видалено з історії.',
  'history.deleteGame': 'Видалити гру з історії',
  'history.confirmDeleteGame': 'Видалити цю гру з історії?',
  'history.clear': 'Очистити всю історію',
  'history.confirmClear': 'Справді очистити всю історію? Цю дію не можна скасувати.',

  // Статистика
  'stats.games': 'Ігри',
  'stats.rounds': 'Раунди',
  'stats.bestRound': 'Найкращий раунд',
  'stats.bestGame': 'Найкраща гра',
  'stats.winsOf': {
    one: 'перем. з {count} гри',
    few: 'перем. з {count} ігор',
    many: 'перем. з {count} ігор',
    other: 'перем. з {count} гри',
  },
  'stats.avgPerRound': 'Сер. / раунд',
  'stats.winRate': '% перемог',
  'stats.busts': 'Bust',
  'stats.flip7s': 'Flip 7',
  'stats.deletePlayer': 'Видалити з історії',
  'stats.confirmDeletePlayer': 'Видалити гравця {name} з історії?',
  'stats.confirmDeletePlayerGames': {
    one: '{name} буде видалено з {count} гри.',
    few: '{name} буде видалено з {count} ігор.',
    many: '{name} буде видалено з {count} ігор.',
    other: '{name} буде видалено з {count} гри.',
  },
  'stats.confirmDeletePlayerWins': 'Виграні ігри збережуться, а переможцем буде вказано «(видалено)».',
  'stats.footnote':
    'Гравців об’єднано за іменем. Flip 7 розпізнається лише під час введення карт.',

  // Редагування гравців
  'players.title': 'Редагувати гравців',
  'players.newPlaceholder': 'Новий гравець',
  'players.add': '+ Додати',
  'players.name': 'Ім’я',
  'players.moveUp': 'Перемістити {name} вгору',
  'players.moveDown': 'Перемістити {name} вниз',
  'players.remove': 'Видалити: {name}',
  'players.confirmRemove': 'Видалити гравця {name} з гри?',
  'players.confirmRemovePoints': 'Видалити гравця {name} з гри? (Буде втрачено очок: {total})',
  'players.hint':
    'Нові гравці починають з 0 очок. Видалені гравці більше не враховуються в рейтингу та перемозі. Порядок визначає черговість введення в кожному раунді.',

  // Налаштування
  'settings.language': 'Мова',
  'settings.languageAuto': 'Автоматично ({language})',
  'settings.appearance': 'Вигляд',
  'settings.themeDark': '🌙 Темна',
  'settings.themeLight': '☀️ Світла',
  'settings.themeSystem': '⚙️ Системна',
  'settings.input': 'Введення',
  'settings.vibration': 'Вібрація під час дотику',
  'settings.vibrationUnavailable': 'Недоступно в цьому браузері (напр. iPhone або Firefox)',
  'settings.vibrationTest': 'Перевірити вібрацію',
  'settings.vibrationTestOk':
    'Вібрацію надіслано. Нічого не відчуваєте? Перевірте в налаштуваннях Android «Звук і вібрація» → «Вібрація під час дотику» / «Тактильний відгук», а також режим енергозбереження та «Не турбувати».',
  'settings.vibrationTestBlocked':
    'Браузер відхилив вібрацію. Перевірте режим енергозбереження та «Не турбувати» або відкрийте застосунок у Chrome.',
  'settings.vibrationTestUnsupported':
    'Ваш браузер не підтримує вібрацію. На Android вона працює в Chrome і Samsung Internet.',

  // Вибір мови
  'language.auto': 'автоматично',
  'language.useDevice': 'Використовувати мову пристрою ({language})',

  // Встановлення
  'install.cta': 'Додати на головний екран',
  'install.ctaHint': 'Як застосунок із власною іконкою, працює й офлайн',
  'install.title': 'Встановити як застосунок',
  'install.iosIntro': 'На iPhone/iPad це робиться через меню «Поширити» (Safari, Chrome або Edge):',
  'install.iosStep1': 'Торкніться **кнопки «Поширити»** (□ зі стрілкою ↑) внизу (або вгорі праворуч)',
  'install.iosStep2': 'Прокрутіть униз і виберіть **«На початковий екран»**',
  'install.iosStep3': 'Торкніться **«Додати»** вгорі праворуч',
  'install.androidIntro': 'Ваш браузер не пропонує прямого вікна. Ось як зробити це вручну:',
  'install.androidStep1': 'Відкрийте **меню браузера ⋮** вгорі праворуч',
  'install.androidStep2': 'Виберіть **«Встановити застосунок»** або **«Додати на головний екран»**',
  'install.androidStep3': 'Підтвердьте – іконка Flip 7 з’явиться на головному екрані',
  'install.desktopIntro': 'На комп’ютері (Chrome або Edge):',
  'install.desktopStep1': 'Натисніть **іконку встановлення** (екран зі стрілкою ↓) праворуч в адресному рядку',
  'install.desktopStep2':
    'Або: меню браузера → **«Встановити застосунок»** / **«Трансляція, збереження й поширення» → «Встановити»**',
  'install.outro': 'Після цього застосунок відкривається на весь екран із власної іконки та працює офлайн.',

  // About
  'about.title': 'Про застосунок',
  'about.version': 'Версія {version}',
  'about.sourceCode': 'Вихідний код на GitHub',
  'about.feedback': 'Повідомити про проблему або покращити переклад',
  'about.license': 'Відкритий код за ліцензією MIT',
  'about.privacy': 'Без облікового запису й без стеження – ваші дані залишаються на вашому пристрої.',
  'about.disclaimer': 'Неофіційний фанатський проєкт, не пов’язаний з The Op Games.',
}
