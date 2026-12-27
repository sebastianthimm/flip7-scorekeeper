import { Fragment, useMemo, type ReactNode } from 'react'
import { FLAG_SVGS } from './flags'
import { createI18n, I18nContext, LOCALES, type Locale } from './index'

export function I18nProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  const value = useMemo(() => createI18n(locale), [locale])
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

/** Renders `**bold**` in translated texts as <b> (used in instructions) */
export function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <b key={i}>{part}</b> : <Fragment key={i}>{part}</Fragment>))}
    </>
  )
}

/** Flag of a language (SVG, otherwise emoji fallback) */
export function Flag({ locale, className = 'h-5 w-[30px]' }: { locale: Locale; className?: string }) {
  const svg = FLAG_SVGS[locale]
  if (!svg) return <span className="text-xl leading-none">{LOCALES[locale].flag}</span>
  return (
    <svg viewBox="0 0 30 20" className={`shrink-0 overflow-hidden rounded-[3px] ring-1 ring-black/20 ${className}`} aria-hidden>
      {svg}
    </svg>
  )
}
