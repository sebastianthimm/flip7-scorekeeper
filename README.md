# Flip 7 · Punkte-Zähler

Web-App (PWA) zum Zählen der Punkte beim Kartenspiel Flip 7 – fürs Handy, offline nutzbar, ohne Server.

## Funktionen

- Spieler anlegen, Zielpunktzahl wählen (Standard 200)
- Runden eintragen per **Karten-Rechner** (Zahlen, x2, Bonus-Karten, Bust, Flip 7 automatisch) oder **direkter Zahl**
- Rangliste, Rundentabelle, Runden nachträglich bearbeiten oder löschen
- Sieger-Erkennung: Nach einer Runde mit ≥ Ziel gewinnt die höchste Punktzahl (Gleichstand → weiterspielen)
- Spielstand bleibt im Browser gespeichert (localStorage)

## Punkte-Regeln

`(Summe Zahlenkarten × 2 bei x2) + Bonus-Karten + 15 bei Flip 7` · Bust = 0

## Entwicklung

```bash
npm install
npm run dev      # Dev-Server, im WLAN auch vom Handy erreichbar
npm test         # Unit-Tests (Vitest)
npm run build    # Production-Build nach dist/
```

Stack: React, TypeScript, Vite, Tailwind CSS, vite-plugin-pwa.
