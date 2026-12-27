/** Zahlenkarten im Spiel: 0 bis 12 */
export const NUMBER_CARDS = Array.from({ length: 13 }, (_, i) => i)

/** Bonus-Karten (Modifikatoren), die nach dem x2 addiert werden */
export const BONUS_CARDS = [2, 4, 6, 8, 10] as const

/** Bonus für 7 verschiedene Zahlenkarten */
export const FLIP7_BONUS = 15
export const FLIP7_COUNT = 7

export const DEFAULT_TARGET = 200

/** Die Karten, die ein Spieler am Ende einer Runde vor sich liegen hat */
export interface Hand {
  /** Verschiedene Zahlenkarten (0–12) */
  numbers: number[]
  /** x2-Karte liegt aus */
  doubled: boolean
  /** Bonus-Karten (+2, +4, ...) */
  bonuses: number[]
  /** Spieler hat eine doppelte Zahl gezogen → 0 Punkte */
  busted: boolean
}

export const emptyHand = (): Hand => ({ numbers: [], doubled: false, bonuses: [], busted: false })

export function isFlip7(hand: Hand): boolean {
  return !hand.busted && new Set(hand.numbers).size >= FLIP7_COUNT
}

export interface ScoreBreakdown {
  numberSum: number
  doubled: boolean
  bonusSum: number
  flip7: boolean
  busted: boolean
  total: number
}

/**
 * Rundenpunkte nach Flip-7-Regeln:
 * (Summe Zahlenkarten × 2 falls x2) + Bonus-Karten + 15 bei Flip 7. Bust = 0.
 */
export function scoreHand(hand: Hand): ScoreBreakdown {
  const numbers = [...new Set(hand.numbers)]
  const numberSum = numbers.reduce((a, b) => a + b, 0)
  const bonusSum = hand.bonuses.reduce((a, b) => a + b, 0)
  const flip7 = isFlip7(hand)

  if (hand.busted) {
    return { numberSum, doubled: hand.doubled, bonusSum, flip7: false, busted: true, total: 0 }
  }

  const total = numberSum * (hand.doubled ? 2 : 1) + bonusSum + (flip7 ? FLIP7_BONUS : 0)
  return { numberSum, doubled: hand.doubled, bonusSum, flip7, busted: false, total }
}

/** Lesbare Rechnung, z. B. "22 × 2 + 4 + 15 = 63" */
export function formatBreakdown(b: ScoreBreakdown): string {
  if (b.busted) return 'Bust = 0'
  const parts: string[] = [String(b.numberSum) + (b.doubled ? ' × 2' : '')]
  if (b.bonusSum) parts.push(String(b.bonusSum))
  if (b.flip7) parts.push(String(FLIP7_BONUS))
  return `${parts.join(' + ')} = ${b.total}`
}
