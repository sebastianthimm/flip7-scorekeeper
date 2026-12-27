/** Number cards in the game: 0 to 12 */
export const NUMBER_CARDS = Array.from({ length: 13 }, (_, i) => i)

/** Modifier cards, added after the x2 */
export const BONUS_CARDS = [2, 4, 6, 8, 10] as const

/** Bonus for 7 different number cards */
export const FLIP7_BONUS = 15
export const FLIP7_COUNT = 7

export const DEFAULT_TARGET = 200

/** The cards a player has in front of them at the end of a round */
export interface Hand {
  /** Distinct number cards (0–12) */
  numbers: number[]
  /** x2 card is in play */
  doubled: boolean
  /** Modifier cards (+2, +4, ...) */
  bonuses: number[]
  /** Player drew a duplicate number → 0 points */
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
 * Round score per the Flip 7 rules:
 * (sum of number cards × 2 if x2) + modifier cards + 15 for Flip 7. Bust = 0.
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

/** Human-readable calculation, e.g. "22 × 2 + 4 + 15 = 63" */
export function formatBreakdown(b: ScoreBreakdown): string {
  if (b.busted) return 'Bust = 0'
  const parts: string[] = [String(b.numberSum) + (b.doubled ? ' × 2' : '')]
  if (b.bonusSum) parts.push(String(b.bonusSum))
  if (b.flip7) parts.push(String(FLIP7_BONUS))
  return `${parts.join(' + ')} = ${b.total}`
}
