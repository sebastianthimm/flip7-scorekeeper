import { canVibrate, type Settings, type Theme } from '../lib/settings'
import { Sheet } from './Sheet'

interface Props {
  settings: Settings
  onChange: (s: Settings) => void
  onClose: () => void
}

const THEMES: [Theme, string][] = [
  ['dark', '🌙 Dunkel'],
  ['light', '☀️ Hell'],
  ['system', '⚙️ System'],
]

export function SettingsSheet({ settings, onChange, onClose }: Props) {
  return (
    <Sheet title="Einstellungen" onClose={onClose}>
      <section className="mb-5">
        <h3 className="mb-2 text-sm font-semibold tracking-wide text-slate-400 uppercase">Darstellung</h3>
        <div className="flex rounded-xl bg-slate-800 p-1 font-semibold">
          {THEMES.map(([t, label]) => (
            <button
              key={t}
              onClick={() => onChange({ ...settings, theme: t })}
              className={`flex-1 rounded-lg py-2.5 ${settings.theme === t ? 'bg-slate-600 text-white' : 'text-slate-400'}`}
            >
              {label}
            </button>
          ))}
        </div>
      </section>

      <section className="mb-4">
        <h3 className="mb-2 text-sm font-semibold tracking-wide text-slate-400 uppercase">Eingabe</h3>
        <label className="flex items-center justify-between gap-4 rounded-xl bg-slate-800 px-4 py-4">
          <span>
            <span className="block text-lg font-semibold">Vibration beim Antippen</span>
            {!canVibrate && (
              <span className="block text-sm text-slate-400">Auf diesem Gerät nicht verfügbar (z. B. iPhone)</span>
            )}
          </span>
          <input
            type="checkbox"
            role="switch"
            checked={settings.vibrate}
            disabled={!canVibrate}
            onChange={(e) => onChange({ ...settings, vibrate: e.target.checked })}
            className="peer sr-only"
          />
          <span
            aria-hidden
            className="relative h-8 w-14 shrink-0 rounded-full bg-slate-600 transition peer-checked:bg-amber-400 peer-disabled:opacity-40 after:absolute after:top-1 after:left-1 after:h-6 after:w-6 after:rounded-full after:bg-[#ffffff] after:shadow after:transition peer-checked:after:translate-x-6"
          />
        </label>
      </section>
    </Sheet>
  )
}
