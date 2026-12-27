import { useEffect, useMemo, useReducer, useState, type ReactNode } from 'react'
import { HistoryScreen } from './components/HistoryScreen'
import { InstallSheet } from './components/InstallSheet'
import { LanguageSheet } from './components/LanguageSheet'
import { PlayersSheet } from './components/PlayersSheet'
import { RoundEntry } from './components/RoundEntry'
import { Scoreboard } from './components/Scoreboard'
import { SettingsSheet } from './components/SettingsSheet'
import { SetupScreen } from './components/SetupScreen'
import { Sheet, SheetButton } from './components/Sheet'
import { WinnerScreen } from './components/WinnerScreen'
import { createTranslator, resolveLocale } from './i18n'
import { I18nProvider } from './i18n/components'
import { appReducer, loadAppState } from './lib/appState'
import { gameStatus } from './lib/game'
import { promptInstall, useInstallState } from './lib/install'
import { saveHistory } from './lib/history'
import { applyTheme, getSettings, saveSettings, watchSystemTheme, type Settings } from './lib/settings'
import { saveGame } from './lib/storage'

type View = { kind: 'board' } | { kind: 'entry'; editIndex?: number } | { kind: 'history' }
type SheetKind = 'menu' | 'players' | 'settings' | 'install' | 'language'

export default function App() {
  const [{ game, history }, dispatch] = useReducer(appReducer, undefined, loadAppState)
  const [settings, setSettings] = useState<Settings>(getSettings)
  const [view, setView] = useState<View>({ kind: 'board' })
  const [sheet, setSheet] = useState<SheetKind | null>(null)
  /** Namen des letzten Spiels, um sie bei "Neues Spiel" vorzubelegen */
  const [lastNames, setLastNames] = useState<string[]>([])
  const install = useInstallState()
  const locale = resolveLocale(settings.language)
  const t = useMemo(() => createTranslator(locale), [locale])

  useEffect(() => saveGame(game), [game])
  useEffect(() => saveHistory(history), [history])
  useEffect(() => {
    saveSettings(settings)
    applyTheme(settings.theme)
    if (settings.theme === 'system') return watchSystemTheme(() => applyTheme('system'))
  }, [settings])
  useEffect(() => {
    document.documentElement.lang = locale
    document.title = t('app.title')
  }, [locale, t])

  const back = () => setView({ kind: 'board' })
  const openHistory = () => {
    setSheet(null)
    setView({ kind: 'history' })
  }

  const status = game ? gameStatus(game) : null

  /** Nativer Installationsdialog, falls vorhanden – sonst Anleitung (iPhone, Firefox, …) */
  const startInstall = async () => {
    if (await promptInstall()) setSheet(null)
    else setSheet('install')
  }

  const newGame = () => {
    if (!game) return
    if (game.rounds.length > 0 && status?.kind !== 'finished' && !confirm(t('menu.confirmEndGame'))) return
    setSheet(null)
    setLastNames(game.players.map((p) => p.name))
    dispatch({ type: 'reset' })
  }

  let screen: ReactNode
  if (view.kind === 'history') {
    screen = (
      <HistoryScreen
        history={history}
        onBack={back}
        onDeleteGame={(id) => dispatch({ type: 'deleteArchived', id })}
        onClearHistory={() => dispatch({ type: 'clearHistory' })}
        onDeletePlayer={(key) => dispatch({ type: 'deleteHistoryPlayer', key })}
      />
    )
  } else if (!game) {
    screen = (
      <SetupScreen
        initialNames={lastNames}
        onOpenHistory={openHistory}
        onOpenSettings={() => setSheet('settings')}
        onOpenLanguage={() => setSheet('language')}
        onInstall={install.standalone ? undefined : startInstall}
        onStart={(names, target) => {
          dispatch({ type: 'start', names, target })
          back()
        }}
      />
    )
  } else if (view.kind === 'entry') {
    const editing = view.editIndex !== undefined
    const editRound = editing ? game.rounds[view.editIndex!] : undefined
    // Beim Bearbeiten nur Spieler zeigen, die in dieser Runde dabei waren (später Hinzugekommene nicht)
    const players = editRound ? game.players.filter((p) => editRound[p.id]) : game.players
    screen = (
      <RoundEntry
        players={players}
        roundNumber={editing ? view.editIndex! + 1 : game.rounds.length + 1}
        initial={editRound}
        onCancel={back}
        onSave={(round) => {
          dispatch(editing ? { type: 'editRound', index: view.editIndex!, round } : { type: 'addRound', round })
          back()
        }}
      />
    )
  } else {
    screen = (
      <>
        <Scoreboard
          game={game}
          onAddRound={() => setView({ kind: 'entry' })}
          onEditRound={(i) => setView({ kind: 'entry', editIndex: i })}
          onUndo={() => {
            if (confirm(t('board.confirmUndo', { n: game.rounds.length }))) dispatch({ type: 'undoRound' })
          }}
          onOpenMenu={() => setSheet('menu')}
        />
        {status?.kind === 'finished' && (
          <WinnerScreen
            game={game}
            winner={status.winner}
            onRematch={() => dispatch({ type: 'rematch' })}
            onNewGame={newGame}
            onUndo={() => setView({ kind: 'entry', editIndex: game.rounds.length - 1 })}
            onOpenHistory={openHistory}
          />
        )}
      </>
    )
  }

  return (
    <I18nProvider locale={locale}>
      {screen}

      {sheet === 'menu' && (
        <Sheet title={t('nav.menu')} onClose={() => setSheet(null)}>
          <div className="flex flex-col gap-2 pb-2">
            {game && <SheetButton onClick={() => setSheet('players')}>👥 {t('players.title')}</SheetButton>}
            <SheetButton onClick={openHistory}>📊 {t('nav.history')}</SheetButton>
            <SheetButton onClick={() => setSheet('settings')}>⚙️ {t('nav.settings')}</SheetButton>
            {!install.standalone && <SheetButton onClick={startInstall}>📲 {t('install.cta')}</SheetButton>}
            {game && (
              <SheetButton onClick={newGame} danger>
                ⏹ {t('menu.endGame')}
              </SheetButton>
            )}
          </div>
        </Sheet>
      )}
      {sheet === 'players' && game && (
        <PlayersSheet game={game} dispatch={dispatch} onClose={() => setSheet(null)} />
      )}
      {sheet === 'install' && <InstallSheet onClose={() => setSheet(null)} />}
      {sheet === 'language' && (
        <LanguageSheet
          setting={settings.language}
          onChange={(language) => setSettings((s) => ({ ...s, language }))}
          onClose={() => setSheet(null)}
        />
      )}
      {sheet === 'settings' && (
        <SettingsSheet
          settings={settings}
          onChange={setSettings}
          onClose={() => setSheet(null)}
          onOpenLanguage={() => setSheet('language')}
        />
      )}
    </I18nProvider>
  )
}
