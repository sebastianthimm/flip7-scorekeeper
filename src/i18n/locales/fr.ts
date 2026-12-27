import type { Messages } from './en'

/** Français. Pluriel CLDR : one (0 et 1), many (grands nombres ronds), other. */
export const fr: Messages = {
  // Application
  'app.title': 'Flip 7 · Marqueur',
  'app.subtitle': 'Marqueur de points',

  // Commun
  'common.back': 'Retour',
  'common.cancel': 'Annuler',
  'common.save': 'Enregistrer',
  'common.close': 'Fermer',
  'common.moveUp': 'Monter',
  'common.moveDown': 'Descendre',
  'common.cannotUndo': 'Cette action est irréversible.',

  // Navigation et menu
  'nav.menu': 'Menu',
  'nav.history': 'Historique et statistiques',
  'nav.historyShort': 'Statistiques',
  'nav.settings': 'Réglages',
  'menu.endGame': 'Terminer la partie / Nouvelle partie',
  'menu.confirmEndGame': 'Terminer la partie en cours ?',

  // Préparation
  'setup.players': 'Joueurs',
  'setup.playerPlaceholder': 'Joueur {n}',
  'setup.removePlayer': 'Retirer le joueur',
  'setup.addPlayer': '+ Ajouter un joueur',
  'setup.target': 'Score à atteindre',
  'setup.start': 'Commencer la partie',
  'setup.minPlayers': 'Saisis au moins 2 joueurs',

  // Tableau des scores
  'board.round': 'Manche {n}',
  'board.target': 'Objectif : {target} points',
  'board.tie': 'Égalité en tête ({names}) – encore une manche !',
  'board.rounds': 'Manches',
  'board.undo': 'Supprimer la dernière manche',
  'board.confirmUndo': 'Supprimer la manche {n} ?',
  'board.editHint': 'Touche une manche (M1, M2 …) pour la corriger.',
  'board.addRound': 'Saisir la manche {n}',
  'round.short': 'M{n}',

  // Tableau des manches
  'table.player': 'Joueur',
  'table.editRound': 'Modifier la manche',

  // Saisie d'une manche
  'entry.editTitle': 'Modifier la manche {n}',
  'entry.modeCards': 'Cartes',
  'entry.modeNumber': 'Nombre',
  'entry.numberCards': 'Cartes Nombre ({count}/{max})',
  'entry.bonusCards': 'Cartes Modificateur',
  'entry.roundPoints': 'Points de cette manche',
  'entry.bust': 'Bust',
  'entry.busted': '✗ BUST',
  'entry.reset': 'Réinitialiser',
  'entry.flip7Bonus': 'FLIP 7 ! +15',
  'entry.saveRound': 'Enregistrer la manche ✓',
  'entry.next': 'Suivant : {name} →',
  'entry.confirmEmpty':
    'Rien n’a été saisi pour {names}.\n\nEnregistrer quand même avec 0 point ?\n(Annuler revient au premier joueur manquant)',

  // Vainqueur
  'winner.afterRounds': {
    one: 'gagne après {count} manche !',
    many: 'gagne après {count} manches !',
    other: 'gagne après {count} manches !',
  },
  'winner.rematch': 'Rejouer avec les mêmes joueurs',
  'winner.newGame': 'Nouvelle partie',
  'winner.viewStats': 'Voir les statistiques',
  'winner.fixLastRound': 'Corriger la dernière manche',

  // Graphique
  'chart.title': 'Évolution des scores',
  'chart.aria': {
    one: 'Évolution des scores sur {count} manche',
    many: 'Évolution des scores sur {count} manches',
    other: 'Évolution des scores sur {count} manches',
  },
  'chart.target': 'Objectif {target}',
  'chart.start': 'Départ',
  'chart.afterRound': 'Après la manche {n}',

  // Historique
  'history.tabStats': 'Statistiques',
  'history.tabGames': 'Parties ({count})',
  'history.empty': 'Aucune partie terminée pour l’instant.',
  'history.emptyHint': 'Dès qu’une partie a un vainqueur, elle apparaît ici.',
  'history.deletedPlayer': '(supprimé)',
  'history.gameMeta': {
    one: '{count} manche · Objectif {target}',
    many: '{count} manches · Objectif {target}',
    other: '{count} manches · Objectif {target}',
  },
  'history.gameOf': 'Partie du {date}',
  'history.winnerDeleted': 'Le vainqueur de cette partie a été supprimé de l’historique.',
  'history.deleteGame': 'Supprimer la partie de l’historique',
  'history.confirmDeleteGame': 'Supprimer cette partie de l’historique ?',
  'history.clear': 'Effacer tout l’historique',
  'history.confirmClear': 'Vraiment effacer tout l’historique ? Cette action est irréversible.',

  // Statistiques
  'stats.games': 'Parties',
  'stats.rounds': 'Manches',
  'stats.bestRound': 'Meilleure manche',
  'stats.bestGame': 'Meilleure partie',
  'stats.winsOf': {
    one: 'sur {count} partie gagnée',
    many: 'sur {count} parties gagnées',
    other: 'sur {count} parties gagnées',
  },
  'stats.avgPerRound': 'Moy. / manche',
  'stats.winRate': '% victoires',
  'stats.busts': 'Bust',
  'stats.flip7s': 'Flip 7',
  'stats.deletePlayer': 'Supprimer de l’historique',
  'stats.confirmDeletePlayer': 'Supprimer {name} de l’historique ?',
  'stats.confirmDeletePlayerGames': {
    one: '{name} sera retiré(e) de {count} partie.',
    many: '{name} sera retiré(e) de {count} parties.',
    other: '{name} sera retiré(e) de {count} parties.',
  },
  'stats.confirmDeletePlayerWins':
    'Les parties gagnées sont conservées, avec « (supprimé) » comme vainqueur.',
  'stats.footnote':
    'Les joueurs sont regroupés par nom. Le Flip 7 n’est détecté que lors de la saisie par cartes.',

  // Modifier les joueurs
  'players.title': 'Modifier les joueurs',
  'players.newPlaceholder': 'Nouveau joueur',
  'players.add': '+ Ajouter',
  'players.name': 'Nom',
  'players.moveUp': 'Monter {name}',
  'players.moveDown': 'Descendre {name}',
  'players.remove': 'Retirer {name}',
  'players.confirmRemove': 'Retirer {name} de la partie ?',
  'players.confirmRemovePoints': 'Retirer {name} de la partie ? ({total} points seront perdus)',
  'players.hint':
    'Les nouveaux joueurs commencent à 0 point. Les joueurs retirés ne comptent plus pour le classement ni la victoire. L’ordre détermine l’ordre de saisie à chaque manche.',

  // Réglages
  'settings.language': 'Langue',
  'settings.languageAuto': 'Automatique ({language})',
  'settings.appearance': 'Apparence',
  'settings.themeDark': '🌙 Sombre',
  'settings.themeLight': '☀️ Clair',
  'settings.themeSystem': '⚙️ Système',
  'settings.input': 'Saisie',
  'settings.vibration': 'Vibrer au toucher',
  'settings.vibrationUnavailable': 'Non disponible dans ce navigateur (p. ex. iPhone ou Firefox)',
  'settings.vibrationTest': 'Tester la vibration',
  'settings.vibrationTestOk':
    'Vibration envoyée. Tu ne sens rien ? Vérifie dans les réglages Android « Sons et vibrations » → « Vibration au toucher » / « Retour haptique », ainsi que l’économiseur de batterie et le mode Ne pas déranger.',
  'settings.vibrationTestBlocked':
    'Le navigateur a refusé la vibration. Vérifie l’économiseur de batterie et le mode Ne pas déranger, ou ouvre l’app dans Chrome.',
  'settings.vibrationTestUnsupported':
    'Ton navigateur ne prend pas en charge la vibration. Sur Android, elle fonctionne dans Chrome et Samsung Internet.',

  // Choix de la langue
  'language.auto': 'automatique',
  'language.useDevice': 'Utiliser la langue de l’appareil ({language})',

  // Installation
  'install.cta': 'Ajouter à l’écran d’accueil',
  'install.ctaHint': 'Comme une app avec sa propre icône, même hors ligne',
  'install.title': 'Installer comme app',
  'install.iosIntro': 'Sur iPhone/iPad, passe par le menu Partager (Safari, Chrome ou Edge) :',
  'install.iosStep1': 'Touche le **bouton Partager** (□ avec ↑) en bas (ou en haut à droite)',
  'install.iosStep2': 'Fais défiler vers le bas et choisis **« Sur l’écran d’accueil »**',
  'install.iosStep3': 'Touche **« Ajouter »** en haut à droite',
  'install.androidIntro': 'Ton navigateur ne propose pas de fenêtre directe. Voici comment faire manuellement :',
  'install.androidStep1': 'Ouvre le **menu du navigateur ⋮** en haut à droite',
  'install.androidStep2': 'Choisis **« Installer l’application »** ou **« Ajouter à l’écran d’accueil »**',
  'install.androidStep3': 'Confirme – l’icône Flip 7 apparaît sur ton écran d’accueil',
  'install.desktopIntro': 'Sur ordinateur (Chrome ou Edge) :',
  'install.desktopStep1': 'Clique sur l’**icône d’installation** (écran avec ↓) à droite de la barre d’adresse',
  'install.desktopStep2':
    'Ou : menu du navigateur → **« Installer l’application »** / **« Caster, enregistrer et partager » → « Installer »**',
  'install.outro': 'Ensuite, l’app s’ouvre en plein écran depuis sa propre icône et fonctionne hors ligne.',

  // About
  'about.title': 'À propos',
  'about.version': 'Version {version}',
  'about.sourceCode': 'Code source sur GitHub',
  'about.feedback': 'Signaler un problème ou améliorer une traduction',
  'about.license': 'Open source sous licence MIT',
  'about.privacy': 'Pas de compte, pas de suivi – tes données restent sur ton appareil.',
  'about.disclaimer': 'Projet de fan non officiel, sans lien avec The Op Games.',
}
