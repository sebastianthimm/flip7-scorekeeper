import { useState } from 'react'
import { LOCALES, useI18n } from '../i18n'
import { Flag } from '../i18n/components'
import type { MessageKey } from '../i18n/locales/en'
import { APP_VERSION, ISSUES_URL, LICENSE_URL, REPO_URL } from '../lib/about'
import { canVibrate, testVibration, type Settings, type Theme } from '../lib/settings'
import { Sheet } from './Sheet'

interface Props {
  settings: Settings
  onChange: (s: Settings) => void
  onClose: () => void
  onOpenLanguage: () => void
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

export function SettingsSheet({ settings, onChange, onClose, onOpenLanguage }: Props) {
  const { t, locale } = useI18n()
  const [testResult, setTestResult] = useState<ReturnType<typeof testVibration> | null>(null)

  return (
    <Sheet title={t('nav.settings')} onClose={onClose}>
      <section className="mb-5">
        <h3 className="mb-2 text-sm font-semibold tracking-wide text-slate-400 uppercase">
          {t('settings.language')}
        </h3>
        <button
          onClick={onOpenLanguage}
          className="flex w-full items-center gap-4 rounded-xl bg-slate-800 px-4 py-4 text-left text-lg font-semibold hover:bg-slate-700"
        >
          <Flag locale={locale} className="h-6 w-9" />
          <span className="flex-1">
            {LOCALES[locale].name}
            {settings.language === 'auto' && (
              <span className="ml-2 text-sm font-normal text-slate-400">({t('language.auto')})</span>
            )}
          </span>
          <span className="text-slate-400">›</span>
        </button>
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

      <section className="mb-4">
        <h3 className="mb-2 text-sm font-semibold tracking-wide text-slate-400 uppercase">{t('about.title')}</h3>
        <div className="flex flex-col gap-2">
          <ExternalLink href={REPO_URL} icon="🐙" label={t('about.sourceCode')} />
          <ExternalLink href={ISSUES_URL} icon="💬" label={t('about.feedback')} />
        </div>
        <div className="mt-3 space-y-1 px-1 pb-2 text-sm text-slate-400">
          <p>
            <a href={LICENSE_URL} target="_blank" rel="noreferrer" className="underline hover:text-slate-200">
              {t('about.license')}
            </a>
          </p>
          <p>{t('about.privacy')}</p>
          <p>{t('about.disclaimer')}</p>
          <p className="text-slate-500">
            Flip 7 Scorekeeper · {t('about.version', { version: APP_VERSION })}
          </p>
        </div>
      </section>
    </Sheet>
  )
}

function ExternalLink({ href, icon, label }: { href: string; icon: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="flex items-center gap-3 rounded-xl bg-slate-800 px-4 py-3.5 font-semibold hover:bg-slate-700"
    >
      <span className="text-lg">{icon}</span>
      <span className="flex-1">{label}</span>
      <span className="text-slate-400">↗</span>
    </a>
  )
}
