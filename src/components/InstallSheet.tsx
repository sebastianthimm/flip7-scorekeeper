import { useI18n } from '../i18n'
import { Rich } from '../i18n/components'
import type { MessageKey } from '../i18n/locales/en'
import { detectPlatform, type Platform } from '../lib/install'
import { Sheet } from './Sheet'

const STEPS: Record<Platform, { intro: MessageKey; steps: MessageKey[] }> = {
  ios: { intro: 'install.iosIntro', steps: ['install.iosStep1', 'install.iosStep2', 'install.iosStep3'] },
  android: {
    intro: 'install.androidIntro',
    steps: ['install.androidStep1', 'install.androidStep2', 'install.androidStep3'],
  },
  desktop: { intro: 'install.desktopIntro', steps: ['install.desktopStep1', 'install.desktopStep2'] },
}

export function InstallSheet({ onClose }: { onClose: () => void }) {
  const { t } = useI18n()
  const { intro, steps } = STEPS[detectPlatform()]
  return (
    <Sheet title={t('install.title')} onClose={onClose}>
      <p className="mb-3 text-slate-300">{t(intro)}</p>
      <ol className="mb-4 flex flex-col gap-2">
        {steps.map((step, i) => (
          <li key={step} className="flex items-start gap-3 rounded-xl bg-slate-800 px-4 py-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-400 font-black text-ink">
              {i + 1}
            </span>
            <span className="pt-0.5">
              <Rich text={t(step)} />
            </span>
          </li>
        ))}
      </ol>
      <p className="pb-3 text-sm text-slate-400">{t('install.outro')}</p>
    </Sheet>
  )
}
