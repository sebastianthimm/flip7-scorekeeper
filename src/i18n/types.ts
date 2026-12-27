/**
 * Plural forms per Unicode CLDR (Intl.PluralRules). `other` is required,
 * the other forms only if the language needs them (e.g. `few` in Polish).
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
