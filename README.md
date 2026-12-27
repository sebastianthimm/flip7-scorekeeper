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

**Also in:** [🇩🇪 Deutsch](#de) · [🇫🇷 Français](#fr) · [🇪🇸 Español](#es) · [🇮🇹 Italiano](#it) · [🇵🇱 Polski](#pl) · [🇺🇦 Українська](#uk) · [🌐 Русский](#ru)

> 🌍 Available in **English, German, French, Spanish, Italian, Polish, Ukrainian and Russian** (follows your device language, switchable with one tap). [Add your language](#add-a-language) – it's a single file.

## Features

- **Card calculator** – tap the cards a player kept; the score is calculated live (`22 × 2 + 4 = 48`). Flip 7 is detected automatically.
- **Quick entry** – or just type the round score.
- **Scoreboard** – ranking, progress to the target, round-by-round table, edit or undo any round.
- **Winner detection** – the game ends after the round in which someone reaches the target (default 200); highest score wins.
- **Score chart** – everyone's progress over the rounds, with tap-to-inspect tooltips.
- **History & stats** – finished games are saved: wins, win rate, average per round, busts, Flip 7s, best round, best game.
- **Players mid-game** – add, rename, remove or reorder players during a game.
- **Multilingual** – 8 languages built in (EN, DE, FR, ES, IT, PL, UK, RU), auto-detected from your device; easy to add more.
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
2. Tap **“Add to home screen”** on the app’s start screen (the label appears in your device language).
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

- 🌍 **Translations** – see below. Only English and German have been reviewed by a native speaker so far; if you spot a mistake in another language, please [open an issue](https://github.com/sebastianthimm/flip7-scorekeeper/issues) or send a PR.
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

<a id="de"></a>

## 🇩🇪 Deutsch

**Inoffizieller Punkte-Zähler für das Kartenspiel *Flip 7*.**
Karten antippen, die App rechnet: Zahlenkarten, ×2, Bonuskarten, Bust und Flip-7-Bonus. Als App auf dem Handy installierbar, funktioniert offline, ohne Konto und ohne Werbung. Alle Daten bleiben auf deinem Gerät.

**▶ Direkt ausprobieren: https://flip7-qfhx.onrender.com**

**Installieren:** Link auf dem Handy öffnen → auf dem Startbildschirm der App **„Zum Startbildschirm hinzufügen“** tippen.

**Funktionen:** Karten-Rechner oder direkte Zahleneingabe · Rangliste und Rundentabelle · Runden korrigieren · Sieger-Erkennung · Punkte-Diagramm · Verlauf und Spielerstatistik · Spieler während des Spiels bearbeiten · 8 Sprachen: Deutsch, Englisch, Französisch, Spanisch, Italienisch, Polnisch, Ukrainisch, Russisch (folgt der Gerätesprache) · Dunkel/Hell · Vibration (Android, abschaltbar).

Inoffizielles Fan-Projekt, nicht verbunden mit The Op Games. Zum Spielen brauchst du das echte Kartenspiel.

<a id="fr"></a>

## 🇫🇷 Français

**Marqueur de points non officiel pour le jeu de cartes *Flip 7*.**
Touche les cartes, l’app calcule : cartes Nombre, ×2, cartes Modificateur, Bust et bonus Flip 7. Installable sur ton téléphone, fonctionne hors ligne, sans compte et sans publicité. Toutes les données restent sur ton appareil.

**▶ Essayer maintenant : https://flip7-qfhx.onrender.com**

**Installer :** ouvre le lien sur ton téléphone → sur l’écran de départ de l’app, touche **« Ajouter à l’écran d’accueil »**.

**Fonctions :** calculateur de cartes ou saisie directe · classement et tableau des manches · correction des manches · détection du vainqueur · graphique des scores · historique et statistiques par joueur · modification des joueurs en cours de partie · 8 langues (suit la langue de l’appareil) · thème sombre/clair · vibration (Android, désactivable).

Projet de fan non officiel, sans lien avec The Op Games. Pour jouer, il te faut le vrai jeu de cartes.

<a id="es"></a>

## 🇪🇸 Español

**Marcador de puntos no oficial para el juego de cartas *Flip 7*.**
Toca las cartas y la app hace las cuentas: cartas de número, ×2, cartas modificadoras, Bust y bonus de Flip 7. Se instala en el móvil como una app, funciona sin conexión, sin cuenta y sin anuncios. Todos los datos se quedan en tu dispositivo.

**▶ Pruébala ahora: https://flip7-qfhx.onrender.com**

**Instalar:** abre el enlace en tu móvil → en la pantalla de inicio de la app, toca **«Añadir a la pantalla de inicio»**.

**Funciones:** calculadora de cartas o entrada directa · clasificación y tabla de rondas · corregir rondas · detección del ganador · gráfico de puntos · historial y estadísticas por jugador · editar jugadores durante la partida · 8 idiomas (sigue el idioma del dispositivo) · tema oscuro/claro · vibración (Android, desactivable).

Proyecto de fans no oficial, sin relación con The Op Games. Para jugar necesitas el juego de cartas real.

<a id="it"></a>

## 🇮🇹 Italiano

**Segnapunti non ufficiale per il gioco di carte *Flip 7*.**
Tocca le carte e l’app fa i conti: carte numero, ×2, carte modificatore, Bust e bonus Flip 7. Si installa sul telefono come un’app, funziona offline, senza account e senza pubblicità. Tutti i dati restano sul tuo dispositivo.

**▶ Provala subito: https://flip7-qfhx.onrender.com**

**Installare:** apri il link sul telefono → nella schermata iniziale dell’app tocca **«Aggiungi alla schermata Home»**.

**Funzioni:** calcolatore delle carte o inserimento diretto · classifica e tabella dei round · correzione dei round · rilevamento del vincitore · grafico dei punti · cronologia e statistiche per giocatore · modifica dei giocatori durante la partita · 8 lingue (segue la lingua del dispositivo) · tema scuro/chiaro · vibrazione (Android, disattivabile).

Progetto amatoriale non ufficiale, non affiliato a The Op Games. Per giocare serve il vero gioco di carte.

<a id="pl"></a>

## 🇵🇱 Polski

**Nieoficjalny licznik punktów do gry karcianej *Flip 7*.**
Dotknij kart, a aplikacja wszystko policzy: karty z liczbami, ×2, karty modyfikatorów, Bust i bonus Flip 7. Można ją zainstalować na telefonie, działa offline, bez konta i bez reklam. Wszystkie dane zostają na Twoim urządzeniu.

**▶ Wypróbuj teraz: https://flip7-qfhx.onrender.com**

**Instalacja:** otwórz link na telefonie → na ekranie startowym aplikacji dotknij **„Dodaj do ekranu głównego”**.

**Funkcje:** kalkulator kart lub bezpośrednie wpisywanie · ranking i tabela rund · poprawianie rund · wyłanianie zwycięzcy · wykres punktów · historia i statystyki graczy · edycja graczy w trakcie gry · 8 języków (zgodnie z językiem urządzenia) · motyw ciemny/jasny · wibracje (Android, można wyłączyć).

Nieoficjalny projekt fanowski, niezwiązany z The Op Games. Do gry potrzebujesz prawdziwej gry karcianej.

<a id="uk"></a>

## 🇺🇦 Українська

**Неофіційний лічильник очок для карткової гри *Flip 7*.**
Торкайтеся карт – застосунок усе порахує: карти з числами, ×2, карти-модифікатори, Bust і бонус Flip 7. Встановлюється на телефон як застосунок, працює офлайн, без облікового запису та без реклами. Усі дані залишаються на вашому пристрої.

**▶ Спробувати зараз: https://flip7-qfhx.onrender.com**

**Встановлення:** відкрийте посилання на телефоні → на стартовому екрані застосунку торкніться **«Додати на головний екран»**.

**Можливості:** калькулятор карт або пряме введення · рейтинг і таблиця раундів · виправлення раундів · визначення переможця · графік очок · історія та статистика гравців · редагування гравців під час гри · 8 мов (за мовою пристрою) · темна/світла тема · вібрація (Android, можна вимкнути).

Неофіційний фанатський проєкт, не пов’язаний з The Op Games. Для гри потрібна справжня карткова гра.

<a id="ru"></a>

## 🌐 Русский

**Неофициальный счётчик очков для карточной игры *Flip 7*.**
Нажимайте на карты – приложение всё посчитает: карты с числами, ×2, карты-модификаторы, Bust и бонус Flip 7. Устанавливается на телефон как приложение, работает офлайн, без аккаунта и без рекламы. Все данные остаются на вашем устройстве.

**▶ Попробовать сейчас: https://flip7-qfhx.onrender.com**

**Установка:** откройте ссылку на телефоне → на стартовом экране приложения нажмите **«Добавить на главный экран»**.

**Возможности:** калькулятор карт или прямой ввод · рейтинг и таблица раундов · исправление раундов · определение победителя · график очков · история и статистика игроков · изменение состава во время игры · 8 языков (по языку устройства) · тёмная/светлая тема · вибрация (Android, можно отключить).

Неофициальный фанатский проект, не связанный с The Op Games. Для игры нужна настоящая карточная игра.
