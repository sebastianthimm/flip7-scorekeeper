# 🃏 Flip 7 Scorekeeper

**An unofficial score tracker for the card game *Flip 7* – right on your phone.**
Tap in the cards each player kept, and the app does the math: number cards, ×2, bonus cards, busts and the Flip 7 bonus. Installable, works offline, no account, no ads.

**▶ Try it now: https://flip7-qfhx.onrender.com**

<p align="center">
  <img src="docs/screenshots/1-card-calculator.png" width="19%" alt="Card calculator" />
  <img src="docs/screenshots/2-scoreboard.png" width="19%" alt="Scoreboard with chart" />
  <img src="docs/screenshots/3-winner.png" width="19%" alt="Winner screen" />
  <img src="docs/screenshots/4-stats.png" width="19%" alt="Player statistics" />
  <img src="docs/screenshots/5-light-mode.png" width="19%" alt="Light mode" />
</p>

> 🌍 Available in **English, German, French, Spanish, Italian, Polish and Ukrainian** (follows your device language, switchable with one tap). [Add your language](#add-a-language) – it's a single file.

## Features

- **Card calculator** – tap the cards a player kept; the score is calculated live (`22 × 2 + 4 = 48`). Flip 7 is detected automatically.
- **Quick entry** – or just type the round score.
- **Scoreboard** – ranking, progress to the target, round-by-round table, edit or undo any round.
- **Winner detection** – the game ends after the round in which someone reaches the target (default 200); highest score wins.
- **Score chart** – everyone's progress over the rounds, with tap-to-inspect tooltips.
- **History & stats** – finished games are saved: wins, win rate, average per round, busts, Flip 7s, best round, best game.
- **Players mid-game** – add, rename, remove or reorder players during a game.
- **Multilingual** – 7 languages built in (EN, DE, FR, ES, IT, PL, UK), auto-detected from your device; easy to add more.
- **Dark / light / system theme**, optional **haptic feedback** (Android).
- **Install to home screen** – full-screen app with its own icon; one tap on Android, step-by-step guide on iPhone.
- **Private by design** – everything is stored locally in your browser. No server, no tracking.

## Scoring rules

| Cards | Points |
|---|---|
| Number cards (0–12) | face value, summed |
| ×2 | doubles the number cards |
| +2 / +4 / +6 / +8 / +10 | added after doubling |
| Flip 7 (7 different numbers) | +15 bonus |
| Bust (duplicate number) | 0 for the round |

`round score = (sum of numbers × 2 if ×2) + bonus cards + 15 if Flip 7`

## Install on your phone

1. Open the demo link on your phone.
2. Tap **„Zum Startbildschirm hinzufügen“** on the start screen.
   - **Android (Chrome):** confirm the install dialog.
   - **iPhone (Safari):** Share button → *Add to Home Screen*.

## Development

Requires Node.js 22+.

```bash
npm install
npm run dev      # dev server, also reachable from your phone on the same Wi-Fi
npm test         # unit tests (Vitest)
npm run lint     # oxlint
npm run build    # production build into dist/
```

**Stack:** React · TypeScript · Vite · Tailwind CSS · vite-plugin-pwa — no backend.

```
src/lib/          game logic, scoring, history, stats (pure functions, unit-tested)
src/components/   screens and UI components
src/i18n/         translations (one file per language) and the tiny i18n runtime
```

### Deploy your own copy

It's a static site – any static host works (Netlify, Vercel, Cloudflare Pages, GitHub Pages, Render).
For [Render](https://render.com), the included `render.yaml` blueprint sets everything up: *New → Blueprint →* select your fork.
Build command `npm ci && npm run build`, publish directory `dist`.

## Contributing

Issues and pull requests are welcome! Ideas that would help most:

- 🌍 **Translations** – see below
- 🐛 Bug reports from real game nights

Please run `npm test` and `npm run lint` before opening a PR.

### Add a language

1. Copy `src/i18n/locales/en.ts` to e.g. `src/i18n/locales/fr.ts`, rename the export to `fr` and type it as `Messages`:
   ```ts
   import type { Messages } from './en'
   export const fr: Messages = { 'app.title': 'Flip 7 · Marqueur', /* … */ }
   ```
2. Register it in `src/i18n/index.ts`:
   ```ts
   fr: { name: 'Français', flag: '🇫🇷', intl: 'fr-FR', messages: fr },
   ```
   Optionally add an SVG flag in `src/i18n/flags.tsx` (otherwise the emoji is used).
3. Run `npm test` – it checks that every key exists, nothing is empty and all `{placeholders}` match.

Notes: keep `{placeholders}` unchanged; plural entries (`{ one, other }`) may use any [CLDR plural forms](https://www.unicode.org/cldr/charts/latest/supplemental/language_plural_rules.html) your language needs; `**text**` renders bold. Dates and numbers are formatted automatically via `Intl`.

## License

[MIT](LICENSE) © 2026 Sebastian Thimm

## Disclaimer

Unofficial fan project. Not affiliated with, endorsed or sponsored by The Op Games.
*Flip 7* is a trademark of its respective owner. This app contains no game artwork or rule texts – you need the physical card game to play.

---

## 🇩🇪 Deutsch

**Inoffizieller Punkte-Zähler für das Kartenspiel *Flip 7*.**
Karten antippen, die App rechnet: Zahlenkarten, ×2, Bonuskarten, Bust und Flip-7-Bonus. Als App auf dem Handy installierbar, funktioniert offline, ohne Konto und ohne Werbung. Alle Daten bleiben auf deinem Gerät.

**▶ Direkt ausprobieren: https://flip7-qfhx.onrender.com**

**Installieren:** Link auf dem Handy öffnen → auf dem Startbildschirm der App **„Zum Startbildschirm hinzufügen“** tippen.

**Funktionen:** Karten-Rechner oder direkte Zahleneingabe · Rangliste und Rundentabelle · Runden korrigieren · Sieger-Erkennung · Punkte-Diagramm · Verlauf und Spielerstatistik · Spieler während des Spiels bearbeiten · 7 Sprachen: Deutsch, Englisch, Französisch, Spanisch, Italienisch, Polnisch, Ukrainisch (folgt der Gerätesprache) · Dunkel/Hell · Vibration (Android, abschaltbar).

Inoffizielles Fan-Projekt, nicht verbunden mit The Op Games. Zum Spielen brauchst du das echte Kartenspiel.
