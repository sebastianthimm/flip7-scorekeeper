import type { ReactNode } from 'react'

/**
 * Flaggen als kleine SVGs (Emoji-Flaggen zeigt Windows nur als Buchstaben an).
 * Für eine neue Sprache hier ein SVG ergänzen – ohne Eintrag wird das Emoji aus LOCALES verwendet.
 * Alle Flaggen im Seitenverhältnis 3:2 (viewBox 0 0 30 20).
 */
export const FLAG_SVGS: Record<string, ReactNode> = {
  // Vereinigtes Königreich (vereinfachter Union Jack)
  en: (
    <>
      <rect width="30" height="20" fill="#012169" />
      <path d="M0 0L30 20M30 0L0 20" stroke="#fff" strokeWidth="4" />
      <path d="M0 0L30 20M30 0L0 20" stroke="#C8102E" strokeWidth="1.6" />
      <path d="M15 0V20M0 10H30" stroke="#fff" strokeWidth="6" />
      <path d="M15 0V20M0 10H30" stroke="#C8102E" strokeWidth="3.6" />
    </>
  ),
  de: (
    <>
      <rect width="30" height="6.67" fill="#000" />
      <rect y="6.67" width="30" height="6.67" fill="#DD0000" />
      <rect y="13.33" width="30" height="6.67" fill="#FFCE00" />
    </>
  ),
  // Spanien (ohne Wappen, vereinfacht)
  es: (
    <>
      <rect width="30" height="20" fill="#AA151B" />
      <rect y="5" width="30" height="10" fill="#F1BF00" />
    </>
  ),
  fr: (
    <>
      <rect width="10" height="20" fill="#002395" />
      <rect x="10" width="10" height="20" fill="#fff" />
      <rect x="20" width="10" height="20" fill="#ED2939" />
    </>
  ),
  it: (
    <>
      <rect width="10" height="20" fill="#009246" />
      <rect x="10" width="10" height="20" fill="#fff" />
      <rect x="20" width="10" height="20" fill="#CE2B37" />
    </>
  ),
  // Ukraine (Code "uk" = Ukrainisch, nicht United Kingdom)
  uk: (
    <>
      <rect width="30" height="10" fill="#0057B7" />
      <rect y="10" width="30" height="10" fill="#FFD700" />
    </>
  ),
  // Russisch: bewusst keine Landesflagge, sondern ein neutrales Sprachkürzel
  ru: (
    <>
      <rect width="30" height="20" fill="#64748b" />
      <text
        x="15"
        y="14.2"
        textAnchor="middle"
        fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
        fontSize="11"
        fontWeight="800"
        fill="#fff"
      >
        RU
      </text>
    </>
  ),
  pl: (
    <>
      <rect width="30" height="10" fill="#fff" />
      <rect y="10" width="30" height="10" fill="#DC143C" />
    </>
  ),
}
