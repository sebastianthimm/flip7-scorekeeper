import { describe, expect, it } from 'vitest'
import { createTranslator, detectLocale, LOCALES, type Locale } from './index'
import { en } from './locales/en'
import type { Message } from './types'

const placeholders = (m: Message) =>
  [...new Set((typeof m === 'string' ? [m] : Object.values(m)).join(' ').match(/\{\w+\}/g) ?? [])].sort()

describe('translations (all languages)', () => {
  const reference = en as Record<string, Message>

  for (const [code, { messages }] of Object.entries(LOCALES)) {
    const locale = messages as Record<string, Message>

    describe(code, () => {
      it('has exactly the keys of the reference (en)', () => {
        expect(Object.keys(locale).sort()).toEqual(Object.keys(reference).sort())
      })

      it('has no empty texts and plural forms always include "other"', () => {
        for (const [key, msg] of Object.entries(locale)) {
          if (typeof msg === 'string') expect(msg.trim(), key).not.toBe('')
          else expect(msg.other?.trim(), key).toBeTruthy()
        }
      })

      it('uses the same placeholders as the reference', () => {
        for (const key of Object.keys(reference)) {
          // Plural forms may omit {count} (e.g. "one: 'a round'"), other placeholders may not
          const expected = placeholders(reference[key]).filter((p) => typeof reference[key] === 'string' || p !== '{count}')
          const actual = placeholders(locale[key])
          for (const p of expected) expect(actual, `${code}: ${key}`).toContain(p)
          for (const p of actual) expect(placeholders(reference[key]), `${code}: ${key} (unknown placeholder)`).toContain(p)
        }
      })
    })
  }
})

describe('createTranslator', () => {
  const t = (l: Locale) => createTranslator(l)

  it('replaces placeholders', () => {
    expect(t('en')('board.round', { n: 3 })).toBe('Round 3')
    expect(t('de')('board.round', { n: 3 })).toBe('Runde 3')
  })

  it('picks the plural form', () => {
    expect(t('en')('winner.afterRounds', { count: 1 })).toBe('wins after 1 round!')
    expect(t('en')('winner.afterRounds', { count: 5 })).toBe('wins after 5 rounds!')
    expect(t('de')('history.gameMeta', { count: 1, target: 200 })).toBe('1 Runde · Ziel 200')
  })

  it('Polish: three plural forms (1 / 2–4 / 5+)', () => {
    const pl = t('pl')
    expect(pl('history.gameMeta', { count: 1, target: 200 })).toBe('1 runda · Cel 200')
    expect(pl('history.gameMeta', { count: 3, target: 200 })).toBe('3 rundy · Cel 200')
    expect(pl('history.gameMeta', { count: 5, target: 200 })).toBe('5 rund · Cel 200')
    expect(pl('history.gameMeta', { count: 22, target: 200 })).toBe('22 rundy · Cel 200')
    expect(pl('history.gameMeta', { count: 12, target: 200 })).toBe('12 rund · Cel 200')
  })

  it('Ukrainian: three plural forms (1 / 2–4 / 5+)', () => {
    const uk = t('uk')
    expect(uk('history.gameMeta', { count: 1, target: 200 })).toBe('1 раунд · Ціль 200')
    expect(uk('history.gameMeta', { count: 3, target: 200 })).toBe('3 раунди · Ціль 200')
    expect(uk('history.gameMeta', { count: 11, target: 200 })).toBe('11 раундів · Ціль 200')
    expect(uk('history.gameMeta', { count: 21, target: 200 })).toBe('21 раунд · Ціль 200')
  })

  it('Russian: three plural forms (1 / 2–4 / 5+)', () => {
    const ru = t('ru')
    expect(ru('history.gameMeta', { count: 1, target: 200 })).toBe('1 раунд · Цель 200')
    expect(ru('history.gameMeta', { count: 2, target: 200 })).toBe('2 раунда · Цель 200')
    expect(ru('history.gameMeta', { count: 7, target: 200 })).toBe('7 раундов · Цель 200')
  })

  it('Russian is the last language in the picker', () => {
    expect(Object.keys(LOCALES).at(-1)).toBe('ru')
  })

  it('French: 0 and 1 are singular', () => {
    expect(t('fr')('stats.winsOf', { count: 1 })).toBe('sur 1 partie gagnée')
    expect(t('fr')('stats.winsOf', { count: 3 })).toBe('sur 3 parties gagnées')
  })

  it('Italian', () => {
    expect(t('it')('board.addRound', { n: 2 })).toBe('Inserisci round 2')
  })

  it('Spanish', () => {
    expect(t('es')('winner.afterRounds', { count: 1 })).toBe('¡gana tras 1 ronda!')
    expect(t('es')('board.addRound', { n: 4 })).toBe('Anotar ronda 4')
  })
})

describe('detectLocale', () => {
  it('uses the first supported device language', () => {
    expect(detectLocale(['ja-JP', 'de-AT', 'en-US'])).toBe('de')
    expect(detectLocale(['en-GB'])).toBe('en')
    expect(detectLocale(['es-MX'])).toBe('es')
    expect(detectLocale(['pl'])).toBe('pl')
    expect(detectLocale(['fr-CA'])).toBe('fr')
    expect(detectLocale(['it-CH'])).toBe('it')
    expect(detectLocale(['uk-UA'])).toBe('uk')
    expect(detectLocale(['ru-RU'])).toBe('ru')
  })

  it('falls back to English', () => {
    expect(detectLocale(['ja-JP'])).toBe('en')
    expect(detectLocale([])).toBe('en')
  })
})
