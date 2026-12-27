import { describe, expect, it } from 'vitest'
import { emptyHand, formatBreakdown, scoreHand, type Hand } from './scoring'

const hand = (h: Partial<Hand>): Hand => ({ ...emptyHand(), ...h })

describe('scoreHand', () => {
  it('leere Hand ergibt 0', () => {
    expect(scoreHand(emptyHand()).total).toBe(0)
  })

  it('addiert Zahlenkarten', () => {
    expect(scoreHand(hand({ numbers: [3, 7, 12] })).total).toBe(22)
  })

  it('x2 verdoppelt nur die Zahlenkarten, Boni kommen danach', () => {
    const b = scoreHand(hand({ numbers: [3, 7, 12], doubled: true, bonuses: [4] }))
    expect(b.total).toBe(48)
    expect(formatBreakdown(b)).toBe('22 × 2 + 4 = 48')
  })

  it('mehrere Boni werden addiert', () => {
    expect(scoreHand(hand({ numbers: [5], bonuses: [2, 10] })).total).toBe(17)
  })

  it('Flip 7 gibt +15 (nicht verdoppelt)', () => {
    const b = scoreHand(hand({ numbers: [0, 1, 2, 3, 4, 5, 6], doubled: true }))
    expect(b.flip7).toBe(true)
    expect(b.total).toBe(21 * 2 + 15)
  })

  it('Bust ergibt 0, egal welche Karten', () => {
    const b = scoreHand(hand({ numbers: [12, 11, 10], doubled: true, bonuses: [10], busted: true }))
    expect(b.total).toBe(0)
    expect(b.flip7).toBe(false)
    expect(formatBreakdown(b)).toBe('Bust = 0')
  })

  it('doppelte Zahlen werden nur einmal gezählt', () => {
    expect(scoreHand(hand({ numbers: [5, 5, 6] })).total).toBe(11)
  })

  it('nur Bonus-Karten ohne Zahlen zählen trotzdem', () => {
    expect(scoreHand(hand({ bonuses: [6] })).total).toBe(6)
  })
})
