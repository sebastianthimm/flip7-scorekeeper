export type Theme = 'dark' | 'light' | 'system'

export interface Settings {
  theme: Theme
  vibrate: boolean
}

const KEY = 'flip7.settings.v1'
const DEFAULTS: Settings = { theme: 'dark', vibrate: true }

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

/** iPhones (Safari) unterstützen die Vibrations-API nicht */
export const canVibrate = typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function'

/** Kurzes haptisches Feedback beim Antippen – nur wenn eingeschaltet und vom Gerät unterstützt */
export function haptic(ms = 10) {
  if (current.vibrate && canVibrate) navigator.vibrate(ms)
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
