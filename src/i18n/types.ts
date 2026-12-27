/**
 * Pluralformen nach Unicode CLDR (Intl.PluralRules). `other` ist Pflicht,
 * die übrigen Formen nur, wenn die Sprache sie braucht (z. B. `few` im Polnischen).
 */
export interface Plural {
  zero?: string
  one?: string
  two?: string
  few?: string
  many?: string
  other: string
}

export type Message = string | Plural
