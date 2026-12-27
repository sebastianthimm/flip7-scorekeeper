import { detectLocale, LOCALES, resolveLocale, useI18n, type LanguageSetting, type Locale } from '../i18n'
import { Flag } from '../i18n/components'
import { Sheet } from './Sheet'

interface Props {
  setting: LanguageSetting
  onChange: (language: LanguageSetting) => void
  onClose: () => void
}

export function LanguageSheet({ setting, onChange, onClose }: Props) {
  const { t } = useI18n()
  const active = resolveLocale(setting)
  const device = detectLocale()

  const choose = (language: LanguageSetting) => {
    onChange(language)
    onClose()
  }

  return (
    <Sheet title={t('settings.language')} onClose={onClose}>
      <ul className="flex flex-col gap-2">
        {(Object.keys(LOCALES) as Locale[]).map((code) => {
          const selected = code === active
          return (
            <li key={code}>
              <button
                onClick={() => choose(code)}
                lang={code}
                aria-current={selected}
                className={`flex w-full items-center gap-4 rounded-xl px-4 py-4 text-left text-lg font-semibold ${
                  selected ? 'bg-slate-700 ring-2 ring-amber-400' : 'bg-slate-800 hover:bg-slate-700'
                }`}
              >
                <Flag locale={code} className="h-6 w-9" />
                <span className="flex-1">
                  {LOCALES[code].name}
                  {selected && setting === 'auto' && (
                    <span className="ml-2 text-sm font-normal text-slate-400">({t('language.auto')})</span>
                  )}
                </span>
                {selected && <span className="text-accent">✓</span>}
              </button>
            </li>
          )
        })}
      </ul>
      {setting !== 'auto' && (
        <button
          onClick={() => choose('auto')}
          className="mt-3 w-full rounded-xl py-3 text-sm font-semibold text-slate-400 hover:text-slate-200"
        >
          {t('language.useDevice', { language: LOCALES[device].name })}
        </button>
      )}
      <div className="pb-3" />
    </Sheet>
  )
}
