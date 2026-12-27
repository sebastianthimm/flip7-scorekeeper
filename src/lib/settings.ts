import type { LanguageSetting } from '../i18n'

export type Theme = 'dark' | 'light' | 'system'

export interface Settings {
  theme: Theme
  vibrate: boolean
  /** 'auto' = device language, otherwise English */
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
    // ignore
  }
}

/** iPhones (Safari) and some browsers (e.g. Firefox) don't support the Vibration API */
export const canVibrate = typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function'

/**
 * Vibration patterns. Many Android motors ignore very short pulses (< ~25 ms) entirely,
 * so these are deliberately a bit longer.
 */
export const HAPTIC = {
  tap: 35,
  reset: 60,
  save: [40, 60, 40],
  test: [200, 100, 200],
} satisfies Record<string, number | number[]>

/** Haptic feedback – only if enabled and supported by the device */
export function haptic(pattern: number | number[] = HAPTIC.tap) {
  if (current.vibrate && canVibrate) navigator.vibrate(pattern)
}

/**
 * Test vibration regardless of the toggle.
 * Returns 'unsupported' (browser can't), 'blocked' (browser refused), 'ok' (command accepted –
 * whether the phone actually vibrates still depends on the Android settings).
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

/** With "system", react to changes of the device theme */
export function watchSystemTheme(onChange: () => void): () => void {
  const mq = prefersLight()
  mq.addEventListener('change', onChange)
  return () => mq.removeEventListener('change', onChange)
}
