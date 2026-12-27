import { describe, expect, it } from 'vitest'
import { createTranslator, detectLocale, LOCALES, type Locale } from './index'
import { en } from './locales/en'
import type { Message } from './types'

const placeholders = (m: Message) =>
  [...new Set((typeof m === 'string' ? [m] : Object.values(m)).join(' ').match(/\{\w+\}/g) ?? [])].sort()

describe('Übersetzungen (alle Sprachen)', () => {
  const reference = en as Record<string, Message>

  for (const [code, { messages }] of Object.entries(LOCALES)) {
    const locale = messages as Record<string, Message>

    describe(code, () => {
      it('hat genau die Schlüssel der Referenz (en)', () => {
        expect(Object.keys(locale).sort()).toEqual(Object.keys(reference).sort())
      })

      it('hat keine leeren Texte und bei Pluralformen immer "other"', () => {
        for (const [key, msg] of Object.entries(locale)) {
          if (typeof msg === 'string') expect(msg.trim(), key).not.toBe('')
          else expect(msg.other?.trim(), key).toBeTruthy()
        }
      })

      it('verwendet dieselben Platzhalter wie die Referenz', () => {
        for (const key of Object.keys(reference)) {
          // Pluralformen dürfen {count} weglassen (z. B. "one: 'a round'"), andere Platzhalter nicht
          const expected = placeholders(reference[key]).filter((p) => typeof reference[key] === 'string' || p !== '{count}')
          const actual = placeholders(locale[key])
          for (const p of expected) expect(actual, `${code}: ${key}`).toContain(p)
          for (const p of actual) expect(placeholders(reference[key]), `${code}: ${key} (unbekannter Platzhalter)`).toContain(p)
        }
      })
    })
  }
})

describe('createTranslator', () => {
  const t = (l: Locale) => createTranslator(l)

  it('ersetzt Platzhalter', () => {
    expect(t('en')('board.round', { n: 3 })).toBe('Round 3')
    expect(t('de')('board.round', { n: 3 })).toBe('Runde 3')
  })

  it('wählt die Pluralform', () => {
    expect(t('en')('winner.afterRounds', { count: 1 })).toBe('wins after 1 round!')
    expect(t('en')('winner.afterRounds', { count: 5 })).toBe('wins after 5 rounds!')
    expect(t('de')('history.gameMeta', { count: 1, target: 200 })).toBe('1 Runde · Ziel 200')
  })
})

describe('detectLocale', () => {
  it('nimmt die erste unterstützte Gerätesprache', () => {
    expect(detectLocale(['fr-FR', 'de-AT', 'en-US'])).toBe('de')
    expect(detectLocale(['en-GB'])).toBe('en')
  })

  it('fällt auf Englisch zurück', () => {
    expect(detectLocale(['ja-JP'])).toBe('en')
    expect(detectLocale([])).toBe('en')
  })
})
