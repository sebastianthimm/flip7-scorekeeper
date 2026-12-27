import type { LanguageSetting } from '../i18n'

export type Theme = 'dark' | 'light' | 'system'

export interface Settings {
  theme: Theme
  vibrate: boolean
  /** 'auto' = Gerätesprache, sonst Englisch */
  language: LanguageSetting
}

const KEY = 'flip7.settings.v1'
const DEFAULTS: Settings = { theme: 'dark', vibrate: true, language: 'auto' }

function load(): Settings {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? { ...DEFAULTS, ...(JSON.parse(raw) as Partial<Settings>) } : DEFAULTS
  } catch {
    return DEFAULTS
  }
}

let current = load()

export const getSettings = () => current

export function saveSettings(s: Settings) {
  current = s
  try {
    localStorage.setItem(KEY, JSON.stringify(s))
  } catch {
    // ignorieren
  }
}

/** iPhones (Safari) und manche Browser (z. B. Firefox) unterstützen die Vibrations-API nicht */
export const canVibrate = typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function'

/**
 * Vibrationsmuster. Sehr kurze Impulse (< ~25 ms) ignorieren viele Android-Motoren komplett,
 * daher bewusst etwas länger.
 */
export const HAPTIC = {
  tap: 35,
  reset: 60,
  save: [40, 60, 40],
  test: [200, 100, 200],
} satisfies Record<string, number | number[]>

/** Haptisches Feedback – nur wenn eingeschaltet und vom Gerät unterstützt */
export function haptic(pattern: number | number[] = HAPTIC.tap) {
  if (current.vibrate && canVibrate) navigator.vibrate(pattern)
}

/**
 * Testvibration unabhängig vom Schalter.
 * Rückgabe: 'unsupported' (Browser kann es nicht), 'blocked' (Browser hat abgelehnt), 'ok' (Befehl angenommen –
 * ob das Handy wirklich vibriert, hängt dann noch von den Android-Einstellungen ab).
 */
export function testVibration(): 'unsupported' | 'blocked' | 'ok' {
  if (!canVibrate) return 'unsupported'
  return navigator.vibrate(HAPTIC.test) ? 'ok' : 'blocked'
}

const prefersLight = () => window.matchMedia('(prefers-color-scheme: light)')

export function resolveTheme(theme: Theme): 'dark' | 'light' {
  return theme === 'system' ? (prefersLight().matches ? 'light' : 'dark') : theme
}

export function applyTheme(theme: Theme) {
  const resolved = resolveTheme(theme)
  document.documentElement.classList.toggle('light', resolved === 'light')
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', resolved === 'light' ? '#f1f5f9' : '#020617')
}

/** Bei "System" auf Änderungen des Geräte-Modus reagieren */
export function watchSystemTheme(onChange: () => void): () => void {
  const mq = prefersLight()
  mq.addEventListener('change', onChange)
  return () => mq.removeEventListener('change', onChange)
}
