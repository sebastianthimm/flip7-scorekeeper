import type { Messages } from './en'

/** Español (internacional, neutro – tuteo, sin regionalismos) */
export const es: Messages = {
  // App
  'app.title': 'Flip 7 · Marcador',
  'app.subtitle': 'Marcador de puntos',

  // Común
  'common.back': 'Atrás',
  'common.cancel': 'Cancelar',
  'common.save': 'Guardar',
  'common.close': 'Cerrar',
  'common.moveUp': 'Subir',
  'common.moveDown': 'Bajar',
  'common.cannotUndo': 'Esta acción no se puede deshacer.',

  // Navegación y menú
  'nav.menu': 'Menú',
  'nav.history': 'Historial y estadísticas',
  'nav.historyShort': 'Estadísticas',
  'nav.settings': 'Ajustes',
  'menu.endGame': 'Terminar partida / Nueva partida',
  'menu.confirmEndGame': '¿Terminar la partida en curso?',

  // Configuración de partida
  'setup.players': 'Jugadores',
  'setup.playerPlaceholder': 'Jugador {n}',
  'setup.removePlayer': 'Quitar jugador',
  'setup.addPlayer': '+ Añadir jugador',
  'setup.target': 'Puntuación objetivo',
  'setup.start': 'Empezar partida',
  'setup.minPlayers': 'Introduce al menos 2 jugadores',

  // Marcador
  'board.round': 'Ronda {n}',
  'board.target': 'Objetivo: {target} puntos',
  'board.tie': 'Empate en cabeza ({names}): ¡una ronda más!',
  'board.rounds': 'Rondas',
  'board.undo': 'Borrar última ronda',
  'board.confirmUndo': '¿Borrar la ronda {n}?',
  'board.editHint': 'Toca una ronda (R1, R2 …) para corregirla.',
  'board.addRound': 'Anotar ronda {n}',
  'round.short': 'R{n}',

  // Tabla de rondas
  'table.player': 'Jugador',
  'table.editRound': 'Editar ronda',

  // Anotar ronda
  'entry.editTitle': 'Editar ronda {n}',
  'entry.modeCards': 'Cartas',
  'entry.modeNumber': 'Número',
  'entry.numberCards': 'Cartas de número ({count}/{max})',
  'entry.bonusCards': 'Cartas modificadoras',
  'entry.roundPoints': 'Puntos de esta ronda',
  'entry.bust': 'Bust',
  'entry.busted': '✗ BUST',
  'entry.reset': 'Restablecer',
  'entry.flip7Bonus': '¡FLIP 7! +15',
  'entry.saveRound': 'Guardar ronda ✓',
  'entry.next': 'Siguiente: {name} →',
  'entry.confirmEmpty':
    'No se anotó nada para {names}.\n\n¿Guardar igualmente con 0 puntos?\n(Cancelar te lleva al primer jugador sin anotar)',

  // Ganador
  'winner.afterRounds': { one: '¡gana tras {count} ronda!', other: '¡gana tras {count} rondas!' },
  'winner.rematch': 'Jugar de nuevo con los mismos',
  'winner.newGame': 'Nueva partida',
  'winner.viewStats': 'Ver estadísticas',
  'winner.fixLastRound': 'Corregir última ronda',

  // Gráfico
  'chart.title': 'Evolución de puntos',
  'chart.aria': { one: 'Evolución de puntos en {count} ronda', other: 'Evolución de puntos en {count} rondas' },
  'chart.target': 'Objetivo {target}',
  'chart.start': 'Inicio',
  'chart.afterRound': 'Tras la ronda {n}',

  // Historial
  'history.tabStats': 'Estadísticas',
  'history.tabGames': 'Partidas ({count})',
  'history.empty': 'Todavía no hay partidas terminadas.',
  'history.emptyHint': 'En cuanto una partida tenga ganador, aparecerá aquí.',
  'history.deletedPlayer': '(eliminado)',
  'history.gameMeta': { one: '{count} ronda · Objetivo {target}', other: '{count} rondas · Objetivo {target}' },
  'history.gameOf': 'Partida del {date}',
  'history.winnerDeleted': 'El ganador de esta partida se eliminó del historial.',
  'history.deleteGame': 'Eliminar partida del historial',
  'history.confirmDeleteGame': '¿Eliminar esta partida del historial?',
  'history.clear': 'Borrar todo el historial',
  'history.confirmClear': '¿Seguro que quieres borrar todo el historial? Esta acción no se puede deshacer.',

  // Estadísticas
  'stats.games': 'Partidas',
  'stats.rounds': 'Rondas',
  'stats.bestRound': 'Mejor ronda',
  'stats.bestGame': 'Mejor partida',
  'stats.winsOf': { one: 'de {count} partida ganada', other: 'de {count} partidas ganadas' },
  'stats.avgPerRound': 'Media / ronda',
  'stats.winRate': '% victorias',
  'stats.busts': 'Bust',
  'stats.flip7s': 'Flip 7',
  'stats.deletePlayer': 'Eliminar del historial',
  'stats.confirmDeletePlayer': '¿Eliminar a {name} del historial?',
  'stats.confirmDeletePlayerGames': {
    one: '{name} se quitará de {count} partida.',
    other: '{name} se quitará de {count} partidas.',
  },
  'stats.confirmDeletePlayerWins': 'Las partidas que ganó se conservan; como ganador aparecerá «(eliminado)».',
  'stats.footnote':
    'Los jugadores se agrupan por nombre. Flip 7 solo se detecta al anotar con cartas.',

  // Editar jugadores
  'players.title': 'Editar jugadores',
  'players.newPlaceholder': 'Nuevo jugador',
  'players.add': '+ Añadir',
  'players.name': 'Nombre',
  'players.moveUp': 'Subir a {name}',
  'players.moveDown': 'Bajar a {name}',
  'players.remove': 'Quitar a {name}',
  'players.confirmRemove': '¿Quitar a {name} de la partida?',
  'players.confirmRemovePoints': '¿Quitar a {name} de la partida? (Se perderán {total} puntos)',
  'players.hint':
    'Los jugadores nuevos empiezan con 0 puntos. Los jugadores quitados ya no cuentan para la clasificación ni para ganar. El orden define el orden de anotación de cada ronda.',

  // Ajustes
  'settings.language': 'Idioma',
  'settings.languageAuto': 'Automático ({language})',
  'settings.appearance': 'Apariencia',
  'settings.themeDark': '🌙 Oscuro',
  'settings.themeLight': '☀️ Claro',
  'settings.themeSystem': '⚙️ Sistema',
  'settings.input': 'Entrada',
  'settings.vibration': 'Vibrar al tocar',
  'settings.vibrationUnavailable': 'No disponible en este navegador (p. ej., iPhone o Firefox)',
  'settings.vibrationTest': 'Probar vibración',
  'settings.vibrationTestOk':
    'Vibración enviada. ¿No notas nada? Revisa en los ajustes de Android «Sonido y vibración» → «Vibración al tocar» o «Respuesta háptica», así como el ahorro de batería y el modo No molestar.',
  'settings.vibrationTestBlocked':
    'El navegador rechazó la vibración. Revisa el ahorro de batería y el modo No molestar, o abre la app en Chrome.',
  'settings.vibrationTestUnsupported':
    'Tu navegador no admite la vibración. En Android funciona en Chrome y Samsung Internet.',

  // Selector de idioma
  'language.auto': 'automático',
  'language.useDevice': 'Usar idioma del dispositivo ({language})',

  // Instalación
  'install.cta': 'Añadir a la pantalla de inicio',
  'install.ctaHint': 'Como app con su propio icono, también sin conexión',
  'install.title': 'Instalar como app',
  'install.iosIntro': 'En iPhone/iPad se hace desde el menú Compartir (Safari, Chrome o Edge):',
  'install.iosStep1': 'Toca el **botón Compartir** (□ con ↑) abajo (o arriba a la derecha)',
  'install.iosStep2': 'Desplázate hacia abajo y elige **«Añadir a pantalla de inicio»**',
  'install.iosStep3': 'Toca **«Añadir»** arriba a la derecha',
  'install.androidIntro': 'Tu navegador no ofrece un diálogo directo. Así se hace manualmente:',
  'install.androidStep1': 'Abre el **menú del navegador ⋮** arriba a la derecha',
  'install.androidStep2': 'Elige **«Instalar app»** o **«Añadir a pantalla de inicio»**',
  'install.androidStep3': 'Confirma: el icono de Flip 7 aparecerá en tu pantalla de inicio',
  'install.desktopIntro': 'En el ordenador (Chrome o Edge):',
  'install.desktopStep1': 'Haz clic en el **icono de instalar** (pantalla con ↓) a la derecha de la barra de direcciones',
  'install.desktopStep2': 'O bien: menú del navegador → **«Instalar app»** o **«Enviar, guardar y compartir» → «Instalar»**',
  'install.outro': 'Después, la app se abre a pantalla completa desde su propio icono y funciona sin conexión.',

  // About
  'about.title': 'Acerca de',
  'about.version': 'Versión {version}',
  'about.sourceCode': 'Código fuente en GitHub',
  'about.feedback': 'Informar de un problema o mejorar una traducción',
  'about.license': 'Código abierto con licencia MIT',
  'about.privacy': 'Sin cuenta ni seguimiento: tus datos se quedan en tu dispositivo.',
  'about.disclaimer': 'Proyecto de fans no oficial, sin relación con The Op Games.',
}
