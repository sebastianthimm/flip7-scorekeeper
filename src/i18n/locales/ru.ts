import type { Messages } from './en'

/**
 * Русский. Множественное число по CLDR: one (1, 21, 31 …), few (2–4, 22–24 …), many (0, 5–20, 25 …), other (дроби).
 */
export const ru: Messages = {
  // Приложение
  'app.title': 'Flip 7 · Счётчик очков',
  'app.subtitle': 'Счётчик очков',

  // Общее
  'common.back': 'Назад',
  'common.cancel': 'Отмена',
  'common.save': 'Сохранить',
  'common.close': 'Закрыть',
  'common.moveUp': 'Вверх',
  'common.moveDown': 'Вниз',
  'common.cannotUndo': 'Это действие нельзя отменить.',

  // Навигация и меню
  'nav.menu': 'Меню',
  'nav.history': 'История и статистика',
  'nav.historyShort': 'Статистика',
  'nav.settings': 'Настройки',
  'menu.endGame': 'Завершить игру / Новая игра',
  'menu.confirmEndGame': 'Завершить текущую игру?',

  // Подготовка
  'setup.players': 'Игроки',
  'setup.playerPlaceholder': 'Игрок {n}',
  'setup.removePlayer': 'Удалить игрока',
  'setup.addPlayer': '+ Добавить игрока',
  'setup.target': 'Цель по очкам',
  'setup.start': 'Начать игру',
  'setup.minPlayers': 'Введите не менее 2 игроков',

  // Табло
  'board.round': 'Раунд {n}',
  'board.target': 'Цель: {target} очков',
  'board.tie': 'Ничья на первом месте ({names}) – ещё один раунд!',
  'board.rounds': 'Раунды',
  'board.undo': 'Удалить последний раунд',
  'board.confirmUndo': 'Удалить раунд {n}?',
  'board.editHint': 'Нажмите на раунд (Р1, Р2 …), чтобы исправить его.',
  'board.addRound': 'Записать раунд {n}',
  'round.short': 'Р{n}',

  // Таблица раундов
  'table.player': 'Игрок',
  'table.editRound': 'Изменить раунд',

  // Ввод раунда
  'entry.editTitle': 'Изменить раунд {n}',
  'entry.modeCards': 'Карты',
  'entry.modeNumber': 'Число',
  'entry.numberCards': 'Карты с числами ({count}/{max})',
  'entry.bonusCards': 'Карты-модификаторы',
  'entry.roundPoints': 'Очки за этот раунд',
  'entry.bust': 'Bust',
  'entry.busted': '✗ BUST',
  'entry.reset': 'Сбросить',
  'entry.flip7Bonus': 'FLIP 7! +15',
  'entry.saveRound': 'Сохранить раунд ✓',
  'entry.next': 'Далее: {name} →',
  'entry.confirmEmpty':
    'Для {names} ничего не введено.\n\nВсё равно сохранить с 0 очков?\n(«Отмена» перейдёт к первому игроку без записи)',

  // Победитель
  'winner.afterRounds': {
    one: 'побеждает после {count} раунда!',
    few: 'побеждает после {count} раундов!',
    many: 'побеждает после {count} раундов!',
    other: 'побеждает после {count} раунда!',
  },
  'winner.rematch': 'Сыграть ещё раз тем же составом',
  'winner.newGame': 'Новая игра',
  'winner.viewStats': 'Посмотреть статистику',
  'winner.fixLastRound': 'Исправить последний раунд',

  // График
  'chart.title': 'Динамика очков',
  'chart.aria': {
    one: 'Динамика очков за {count} раунд',
    few: 'Динамика очков за {count} раунда',
    many: 'Динамика очков за {count} раундов',
    other: 'Динамика очков за {count} раунда',
  },
  'chart.target': 'Цель {target}',
  'chart.start': 'Старт',
  'chart.afterRound': 'После раунда {n}',

  // История
  'history.tabStats': 'Статистика',
  'history.tabGames': 'Игры ({count})',
  'history.empty': 'Пока нет завершённых игр.',
  'history.emptyHint': 'Как только в игре определится победитель, она появится здесь.',
  'history.deletedPlayer': '(удалён)',
  'history.gameMeta': {
    one: '{count} раунд · Цель {target}',
    few: '{count} раунда · Цель {target}',
    many: '{count} раундов · Цель {target}',
    other: '{count} раунда · Цель {target}',
  },
  'history.gameOf': 'Игра от {date}',
  'history.winnerDeleted': 'Победитель этой игры удалён из истории.',
  'history.deleteGame': 'Удалить игру из истории',
  'history.confirmDeleteGame': 'Удалить эту игру из истории?',
  'history.clear': 'Очистить всю историю',
  'history.confirmClear': 'Действительно очистить всю историю? Это действие нельзя отменить.',

  // Статистика
  'stats.games': 'Игры',
  'stats.rounds': 'Раунды',
  'stats.bestRound': 'Лучший раунд',
  'stats.bestGame': 'Лучшая игра',
  'stats.winsOf': {
    one: 'поб. из {count} игры',
    few: 'поб. из {count} игр',
    many: 'поб. из {count} игр',
    other: 'поб. из {count} игры',
  },
  'stats.avgPerRound': 'Ср. / раунд',
  'stats.winRate': '% побед',
  'stats.busts': 'Bust',
  'stats.flip7s': 'Flip 7',
  'stats.deletePlayer': 'Удалить из истории',
  'stats.confirmDeletePlayer': 'Удалить игрока {name} из истории?',
  'stats.confirmDeletePlayerGames': {
    one: '{name} будет удалён(а) из {count} игры.',
    few: '{name} будет удалён(а) из {count} игр.',
    many: '{name} будет удалён(а) из {count} игр.',
    other: '{name} будет удалён(а) из {count} игры.',
  },
  'stats.confirmDeletePlayerWins': 'Выигранные игры сохранятся, а победителем будет указано «(удалён)».',
  'stats.footnote': 'Игроки объединяются по имени. Flip 7 распознаётся только при вводе карт.',

  // Редактирование игроков
  'players.title': 'Изменить игроков',
  'players.newPlaceholder': 'Новый игрок',
  'players.add': '+ Добавить',
  'players.name': 'Имя',
  'players.moveUp': 'Переместить {name} вверх',
  'players.moveDown': 'Переместить {name} вниз',
  'players.remove': 'Удалить: {name}',
  'players.confirmRemove': 'Удалить игрока {name} из игры?',
  'players.confirmRemovePoints': 'Удалить игрока {name} из игры? (Будет потеряно очков: {total})',
  'players.hint':
    'Новые игроки начинают с 0 очков. Удалённые игроки больше не учитываются в рейтинге и победе. Порядок определяет очерёдность ввода в каждом раунде.',

  // Настройки
  'settings.language': 'Язык',
  'settings.languageAuto': 'Автоматически ({language})',
  'settings.appearance': 'Оформление',
  'settings.themeDark': '🌙 Тёмная',
  'settings.themeLight': '☀️ Светлая',
  'settings.themeSystem': '⚙️ Системная',
  'settings.input': 'Ввод',
  'settings.vibration': 'Вибрация при нажатии',
  'settings.vibrationUnavailable': 'Недоступно в этом браузере (напр. iPhone или Firefox)',
  'settings.vibrationTest': 'Проверить вибрацию',
  'settings.vibrationTestOk':
    'Вибрация отправлена. Ничего не чувствуете? Проверьте в настройках Android «Звук и вибрация» → «Вибрация при касании» / «Тактильная отдача», а также режим энергосбережения и «Не беспокоить».',
  'settings.vibrationTestBlocked':
    'Браузер отклонил вибрацию. Проверьте режим энергосбережения и «Не беспокоить» или откройте приложение в Chrome.',
  'settings.vibrationTestUnsupported':
    'Ваш браузер не поддерживает вибрацию. На Android она работает в Chrome и Samsung Internet.',

  // Выбор языка
  'language.auto': 'автоматически',
  'language.useDevice': 'Использовать язык устройства ({language})',

  // Установка
  'install.cta': 'Добавить на главный экран',
  'install.ctaHint': 'Как приложение со своим значком, работает и офлайн',
  'install.title': 'Установить как приложение',
  'install.iosIntro': 'На iPhone/iPad это делается через меню «Поделиться» (Safari, Chrome или Edge):',
  'install.iosStep1': 'Нажмите **кнопку «Поделиться»** (□ со стрелкой ↑) внизу (или вверху справа)',
  'install.iosStep2': 'Прокрутите вниз и выберите **«На экран „Домой“»**',
  'install.iosStep3': 'Нажмите **«Добавить»** вверху справа',
  'install.androidIntro': 'Ваш браузер не предлагает прямого окна. Вот как сделать это вручную:',
  'install.androidStep1': 'Откройте **меню браузера ⋮** вверху справа',
  'install.androidStep2': 'Выберите **«Установить приложение»** или **«Добавить на главный экран»**',
  'install.androidStep3': 'Подтвердите – значок Flip 7 появится на главном экране',
  'install.desktopIntro': 'На компьютере (Chrome или Edge):',
  'install.desktopStep1': 'Нажмите **значок установки** (экран со стрелкой ↓) справа в адресной строке',
  'install.desktopStep2':
    'Или: меню браузера → **«Установить приложение»** / **«Трансляция, сохранение и отправка» → «Установить»**',
  'install.outro': 'После этого приложение открывается на весь экран со своего значка и работает офлайн.',

  // About
  'about.title': 'О приложении',
  'about.version': 'Версия {version}',
  'about.sourceCode': 'Исходный код на GitHub',
  'about.feedback': 'Сообщить о проблеме или улучшить перевод',
  'about.license': 'Открытый код по лицензии MIT',
  'about.privacy': 'Без аккаунта и без отслеживания – ваши данные остаются на вашем устройстве.',
  'about.disclaimer': 'Неофициальный фанатский проект, не связанный с The Op Games.',
}
