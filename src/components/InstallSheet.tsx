import { detectPlatform } from '../lib/install'
import { Sheet } from './Sheet'

const STEPS = {
  ios: {
    intro: 'Auf dem iPhone/iPad geht das über das Teilen-Menü (Safari, Chrome oder Edge):',
    steps: [
      <>
        Unten (bzw. oben rechts) auf das <b>Teilen-Symbol</b> <span className="whitespace-nowrap">(□ mit ↑)</span>{' '}
        tippen
      </>,
      <>
        Nach unten scrollen und <b>„Zum Home-Bildschirm“</b> wählen
      </>,
      <>
        Oben rechts auf <b>„Hinzufügen“</b> tippen
      </>,
    ],
  },
  android: {
    intro: 'Dein Browser bietet keinen direkten Dialog an. So geht es von Hand:',
    steps: [
      <>
        Oben rechts das <b>Browser-Menü ⋮</b> öffnen
      </>,
      <>
        <b>„App installieren“</b> oder <b>„Zum Startbildschirm hinzufügen“</b> wählen
      </>,
      <>Bestätigen – das Flip-7-Icon erscheint auf dem Startbildschirm</>,
    ],
  },
  desktop: {
    intro: 'Am Computer (Chrome oder Edge):',
    steps: [
      <>
        In der Adressleiste rechts auf das <b>Installieren-Symbol</b> (Bildschirm mit ↓) klicken
      </>,
      <>
        Oder: Browser-Menü → <b>„App installieren“</b> bzw. <b>„Streamen, speichern und teilen“ → „Installieren“</b>
      </>,
    ],
  },
}

export function InstallSheet({ onClose }: { onClose: () => void }) {
  const { intro, steps } = STEPS[detectPlatform()]
  return (
    <Sheet title="Als App installieren" onClose={onClose}>
      <p className="mb-3 text-slate-300">{intro}</p>
      <ol className="mb-4 flex flex-col gap-2">
        {steps.map((step, i) => (
          <li key={i} className="flex items-start gap-3 rounded-xl bg-slate-800 px-4 py-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-400 font-black text-ink">
              {i + 1}
            </span>
            <span className="pt-0.5">{step}</span>
          </li>
        ))}
      </ol>
      <p className="pb-3 text-sm text-slate-400">
        Danach startet die App im Vollbild über ihr eigenes Icon und funktioniert auch offline.
      </p>
    </Sheet>
  )
}
