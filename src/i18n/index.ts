import { createContext, useContext } from 'react'
import type { Plural } from './types'
import { de } from './locales/de'
import { en, type MessageKey, type Messages } from './locales/en'
import { es } from './locales/es'
import { fr } from './locales/fr'
import { it } from './locales/it'
import { pl } from './locales/pl'
import { ru } from './locales/ru'
import { uk } from './locales/uk'

/**
 * Verfügbare Sprachen (Reihenfolge = Reihenfolge in der Auswahl). Neue Sprache hinzufügen:
 *   1. src/i18n/locales/en.ts nach z. B. fr.ts kopieren und übersetzen (Typ `Messages` erzwingt Vollständigkeit)
 *   2. hier eine Zeile ergänzen (`flag` = Emoji als Fallback; optional ein SVG in flags.tsx)
 */
export const LOCALES = {
  en: { name: 'English', flag: '🇬🇧', intl: 'en-US', messages: en },
  de: { name: 'Deutsch', flag: '🇩🇪', intl: 'de-DE', messages: de },
  fr: { name: 'Français', flag: '🇫🇷', intl: 'fr-FR', messages: fr },
  es: { name: 'Español', flag: '🇪🇸', intl: 'es', messages: es },
  it: { name: 'Italiano', flag: '🇮🇹', intl: 'it-IT', messages: it },
  pl: { name: 'Polski', flag: '🇵🇱', intl: 'pl-PL', messages: pl },
  uk: { name: 'Українська', flag: '🇺🇦', intl: 'uk-UA', messages: uk },
  // Bewusst ohne Landesflagge: neutrales Sprachkürzel (siehe flags.tsx)
  ru: { name: 'Русский', flag: '🌐', intl: 'ru-RU', messages: ru },
} satisfies Record<string, { name: string; flag: string; intl: string; messages: Messages }>

export type Locale = keyof typeof LOCALES
export type LanguageSetting = 'auto' | Locale
export const FALLBACK_LOCALE: Locale = 'en'

const isLocale = (x: string): x is Locale => x in LOCALES

/** Erste passende Gerätesprache, sonst Englisch */
export function detectLocale(languages: readonly string[] = navigator.languages ?? [navigator.language]): Locale {
  for (const lang of languages) {
    const base = lang.toLowerCase().split('-')[0]
    if (isLocale(base)) return base
  }
  return FALLBACK_LOCALE
}

export const resolveLocale = (setting: LanguageSetting): Locale => (setting === 'auto' ? detectLocale() : setting)

export type Params = Record<string, string | number>

const interpolate = (text: string, params?: Params) =>
  params ? text.replace(/\{(\w+)\}/g, (m, k: string) => (k in params ? String(params[k]) : m)) : text

/** Übersetzungsfunktion für eine Sprache (auch außerhalb von React nutzbar, z. B. in Tests) */
export function createTranslator(locale: Locale) {
  const { messages, intl } = LOCALES[locale]
  const plural = new Intl.PluralRules(intl)
  return (key: MessageKey, params?: Params): string => {
    const msg: string | Plural = messages[key] ?? en[key]
    if (typeof msg === 'string') return interpolate(msg, params)
    const count = Number(params?.count ?? 0)
    const form = plural.select(count) as keyof Plural
    return interpolate(msg[form] ?? msg.other, params)
  }
}

export type Translate = ReturnType<typeof createTranslator>

interface I18n {
  locale: Locale
  t: Translate
  formatNumber: (n: number, options?: Intl.NumberFormatOptions) => string
  formatDate: (ts: number, options?: Intl.DateTimeFormatOptions) => string
}

export function createI18n(locale: Locale): I18n {
  const { intl } = LOCALES[locale]
  return {
    locale,
    t: createTranslator(locale),
    formatNumber: (n, options) => new Intl.NumberFormat(intl, options).format(n),
    formatDate: (ts, options) => new Date(ts).toLocaleString(intl, options),
  }
}

export const I18nContext = createContext<I18n>(createI18n(FALLBACK_LOCALE))

export const useI18n = () => useContext(I18nContext)
