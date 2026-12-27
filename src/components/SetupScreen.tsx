import { useState } from 'react'
import { DEFAULT_TARGET } from '../lib/scoring'

interface Props {
  initialNames?: string[]
  onStart: (names: string[], target: number) => void
  onOpenHistory: () => void
  onOpenSettings: () => void
  /** Nur gesetzt, wenn die App noch nicht installiert ist */
  onInstall?: () => void
}

export function SetupScreen({ initialNames, onStart, onOpenHistory, onOpenSettings, onInstall }: Props) {
  const [names, setNames] = useState<string[]>(initialNames?.length ? initialNames : ['', '', ''])
  const [target, setTarget] = useState(DEFAULT_TARGET)

  const cleaned = names.map((n) => n.trim()).filter(Boolean)
  const canStart = cleaned.length >= 2 && target > 0

  const update = (i: number, value: string) => setNames((ns) => ns.map((n, j) => (j === i ? value : n)))
  const remove = (i: number) => setNames((ns) => ns.filter((_, j) => j !== i))
  const move = (i: number, dir: -1 | 1) =>
    setNames((ns) => {
      const j = i + dir
      if (j < 0 || j >= ns.length) return ns
      const copy = [...ns]
      ;[copy[i], copy[j]] = [copy[j], copy[i]]
      return copy
    })

  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col px-4 safe-top safe-bottom">
      <header className="py-6 text-center">
        <h1 className="text-4xl font-black tracking-tight">
          Flip <span className="text-accent">7</span>
        </h1>
        <p className="mt-1 text-slate-400">Punkte-Zähler</p>
      </header>

      {onInstall && (
        <button
          type="button"
          onClick={onInstall}
          className="mb-5 flex w-full items-center gap-3 rounded-2xl bg-sky-400/15 px-4 py-3 text-left ring-1 ring-sky-400/40 hover:bg-sky-400/25"
        >
          <span className="text-2xl">📲</span>
          <span className="flex-1">
            <span className="block font-bold">Zum Startbildschirm hinzufügen</span>
            <span className="block text-sm text-slate-400">Als App mit eigenem Icon, auch offline</span>
          </span>
          <span className="text-slate-400">›</span>
        </button>
      )}

      <form
        className="flex flex-1 flex-col gap-6"
        onSubmit={(e) => {
          e.preventDefault()
          if (canStart) onStart(cleaned, target)
        }}
      >
        <section>
          <h2 className="mb-2 text-sm font-semibold tracking-wide text-slate-400 uppercase">Spieler</h2>
          <ul className="flex flex-col gap-2">
            {names.map((name, i) => (
              <li key={i} className="flex items-center gap-2">
                <span className="w-6 text-right text-slate-500">{i + 1}.</span>
                <input
                  value={name}
                  onChange={(e) => update(i, e.target.value)}
                  placeholder={`Spieler ${i + 1}`}
                  autoCapitalize="words"
                  enterKeyHint="next"
                  className="min-w-0 flex-1 rounded-xl bg-slate-800 px-4 py-3 text-lg outline-none focus:ring-2 focus:ring-amber-400"
                />
                <div className="flex flex-col">
                  <button
                    type="button"
                    aria-label="Nach oben"
                    onClick={() => move(i, -1)}
                    disabled={i === 0}
                    className="px-2 text-xs text-slate-400 disabled:opacity-20"
                  >
                    ▲
                  </button>
                  <button
                    type="button"
                    aria-label="Nach unten"
                    onClick={() => move(i, 1)}
                    disabled={i === names.length - 1}
                    className="px-2 text-xs text-slate-400 disabled:opacity-20"
                  >
                    ▼
                  </button>
                </div>
                <button
                  type="button"
                  aria-label="Spieler entfernen"
                  onClick={() => remove(i)}
                  className="rounded-lg px-3 py-3 text-slate-400 hover:bg-slate-800 hover:text-rose-400"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => setNames((ns) => [...ns, ''])}
            className="mt-3 w-full rounded-xl border-2 border-dashed border-slate-700 py-3 font-semibold text-slate-300 hover:border-amber-400 hover:text-accent"
          >
            + Spieler hinzufügen
          </button>
        </section>

        <section>
          <h2 className="mb-2 text-sm font-semibold tracking-wide text-slate-400 uppercase">Zielpunktzahl</h2>
          <div className="flex gap-2">
            {[100, 200, 300].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTarget(t)}
                className={`flex-1 rounded-xl py-3 text-lg font-bold ${
                  target === t ? 'bg-amber-400 text-ink' : 'bg-slate-800 text-slate-300'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </section>

        <div className="mt-auto pt-4">
          <button
            type="submit"
            disabled={!canStart}
            className="w-full rounded-2xl bg-amber-400 py-4 text-xl font-black text-ink shadow-lg shadow-amber-400/20 disabled:bg-slate-700 disabled:text-slate-500 disabled:shadow-none"
          >
            Spiel starten
          </button>
          {!canStart && <p className="mt-2 text-center text-sm text-slate-500">Mindestens 2 Spieler eintragen</p>}
          <div className="mt-3 flex">
            <button
              type="button"
              onClick={onOpenHistory}
              className="flex-1 rounded-2xl py-3 font-semibold text-slate-400 hover:text-slate-200"
            >
              📊 Verlauf & Statistik
            </button>
            <button
              type="button"
              onClick={onOpenSettings}
              className="flex-1 rounded-2xl py-3 font-semibold text-slate-400 hover:text-slate-200"
            >
              ⚙️ Einstellungen
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}
