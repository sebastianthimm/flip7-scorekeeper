import { useState } from 'react'
import { detectLocale, LOCALES, useI18n, type LanguageSetting, type Locale } from '../i18n'
import type { MessageKey } from '../i18n/locales/en'
import { canVibrate, testVibration, type Settings, type Theme } from '../lib/settings'
import { Sheet } from './Sheet'

interface Props {
  settings: Settings
  onChange: (s: Settings) => void
  onClose: () => void
}

const THEMES: [Theme, MessageKey][] = [
  ['dark', 'settings.themeDark'],
  ['light', 'settings.themeLight'],
  ['system', 'settings.themeSystem'],
]

const TEST_RESULT: Record<ReturnType<typeof testVibration>, MessageKey> = {
  ok: 'settings.vibrationTestOk',
  blocked: 'settings.vibrationTestBlocked',
  unsupported: 'settings.vibrationTestUnsupported',
}

const segment = (active: boolean) =>
  `flex-1 rounded-lg px-2 py-2.5 whitespace-nowrap ${active ? 'bg-slate-600 text-white' : 'text-slate-400'}`

export function SettingsSheet({ settings, onChange, onClose }: Props) {
  const { t } = useI18n()
  const [testResult, setTestResult] = useState<ReturnType<typeof testVibration> | null>(null)
  const languages: [LanguageSetting, string][] = [
    ['auto', t('settings.languageAuto', { language: LOCALES[detectLocale()].name })],
    ...(Object.keys(LOCALES) as Locale[]).map((l): [LanguageSetting, string] => [l, LOCALES[l].name]),
  ]

  return (
    <Sheet title={t('nav.settings')} onClose={onClose}>
      <section className="mb-5">
        <h3 className="mb-2 text-sm font-semibold tracking-wide text-slate-400 uppercase">
          {t('settings.language')}
        </h3>
        <div className="flex flex-wrap rounded-xl bg-slate-800 p-1 font-semibold">
          {languages.map(([value, label]) => (
            <button
              key={value}
              onClick={() => onChange({ ...settings, language: value })}
              className={segment(settings.language === value)}
              lang={value === 'auto' ? undefined : value}
            >
              {label}
            </button>
          ))}
        </div>
      </section>

      <section className="mb-5">
        <h3 className="mb-2 text-sm font-semibold tracking-wide text-slate-400 uppercase">
          {t('settings.appearance')}
        </h3>
        <div className="flex rounded-xl bg-slate-800 p-1 font-semibold">
          {THEMES.map(([theme, key]) => (
            <button
              key={theme}
              onClick={() => onChange({ ...settings, theme })}
              className={segment(settings.theme === theme)}
            >
              {t(key)}
            </button>
          ))}
        </div>
      </section>

      <section className="mb-4">
        <h3 className="mb-2 text-sm font-semibold tracking-wide text-slate-400 uppercase">{t('settings.input')}</h3>
        <label className="flex items-center justify-between gap-4 rounded-xl bg-slate-800 px-4 py-4">
          <span>
            <span className="block text-lg font-semibold">{t('settings.vibration')}</span>
            {!canVibrate && (
              <span className="block text-sm text-slate-400">{t('settings.vibrationUnavailable')}</span>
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
        {canVibrate && (
          <button
            onClick={() => setTestResult(testVibration())}
            className="mt-2 w-full rounded-xl bg-slate-800 px-4 py-3 font-semibold text-slate-300 hover:bg-slate-700"
          >
            📳 {t('settings.vibrationTest')}
          </button>
        )}
        {testResult && (
          <p className={`mt-2 text-sm ${testResult === 'ok' ? 'text-slate-400' : 'text-rose-400'}`}>
            {t(TEST_RESULT[testResult])}
          </p>
        )}
      </section>
    </Sheet>
  )
}
