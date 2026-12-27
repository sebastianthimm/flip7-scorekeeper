import { useState } from 'react'
import type { Player, PlayerRoundScore, Round } from '../lib/game'
import {
  BONUS_CARDS,
  FLIP7_COUNT,
  NUMBER_CARDS,
  emptyHand,
  formatBreakdown,
  scoreHand,
  type Hand,
} from '../lib/scoring'
import { useI18n } from '../i18n'
import { HAPTIC, haptic } from '../lib/settings'

type Mode = 'cards' | 'manual'

interface Draft {
  mode: Mode
  hand: Hand
  /** Freitext-Eingabe im Zahl-Modus */
  manual: string
}

interface Props {
  players: Player[]
  roundNumber: number
  /** Vorhandene Runde beim Bearbeiten */
  initial?: Round
  onSave: (round: Round) => void
  onCancel: () => void
}

function draftFromScore(score: PlayerRoundScore | undefined, mode: Mode): Draft {
  if (!score) return { mode, hand: emptyHand(), manual: '' }
  if (score.hand) return { mode: 'cards', hand: score.hand, manual: '' }
  return {
    mode: 'manual',
    hand: { ...emptyHand(), busted: score.busted },
    manual: score.busted ? '' : String(score.points),
  }
}

function isEmptyDraft(d: Draft) {
  return !d.manual && !d.hand.busted && !d.hand.doubled && !d.hand.numbers.length && !d.hand.bonuses.length
}

function draftToScore(d: Draft): PlayerRoundScore {
  if (d.mode === 'cards') {
    const b = scoreHand(d.hand)
    return { points: b.total, busted: b.busted, flip7: b.flip7, hand: d.hand }
  }
  const n = Number.parseInt(d.manual, 10)
  return {
    points: d.hand.busted || Number.isNaN(n) ? 0 : Math.max(0, n),
    busted: d.hand.busted,
    flip7: false,
  }
}

/** Rahmen für ausgewählte Karten */
const SELECTED = 'ring-4 ring-white ring-offset-2 ring-offset-slate-950 -translate-y-0.5'

const toggle = (arr: number[], v: number) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v])

export function RoundEntry({ players, roundNumber, initial, onSave, onCancel }: Props) {
  const [drafts, setDrafts] = useState<Record<string, Draft>>(() =>
    Object.fromEntries(players.map((p) => [p.id, draftFromScore(initial?.[p.id], 'cards')])),
  )
  const [step, setStep] = useState(0)
  const { t } = useI18n()

  const player = players[step]
  const draft = drafts[player.id]
  const isLast = step === players.length - 1

  const setDraft = (id: string, fn: (d: Draft) => Draft) => setDrafts((ds) => ({ ...ds, [id]: fn(ds[id]) }))
  const setHand = (fn: (h: Hand) => Hand) => {
    haptic()
    setDraft(player.id, (d) => ({ ...d, hand: fn(d.hand) }))
  }

  /** Modus für aktuellen Spieler setzen und für alle folgenden, die noch nichts eingegeben haben */
  const setMode = (mode: Mode) =>
    setDrafts((ds) => {
      const next = { ...ds }
      players.forEach((p, i) => {
        if (i === step || (i > step && isEmptyDraft(ds[p.id]))) next[p.id] = { ...ds[p.id], mode }
      })
      return next
    })

  /** Eingabe des aktuellen Spielers komplett leeren (Modus bleibt) */
  const resetCurrent = () => {
    haptic(HAPTIC.reset)
    setDraft(player.id, (d) => ({ ...d, hand: emptyHand(), manual: '' }))
  }

  const save = () => {
    const empty = players.filter((p) => isEmptyDraft(drafts[p.id]))
    if (empty.length > 0) {
      const names = empty.map((p) => p.name).join(', ')
      const ok = confirm(t('entry.confirmEmpty', { names }))
      if (!ok) {
        setStep(players.indexOf(empty[0]))
        return
      }
    }
    haptic(HAPTIC.save)
    onSave(Object.fromEntries(players.map((p) => [p.id, draftToScore(drafts[p.id])])))
  }

  const score = draftToScore(draft)
  const breakdown = scoreHand(draft.hand)
  const numbersFull = draft.hand.numbers.length >= FLIP7_COUNT

  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col px-4 safe-top">
      <header className="flex items-center justify-between py-3">
        <button onClick={onCancel} className="rounded-xl px-2 py-2 font-semibold text-slate-400 hover:text-slate-200">
          ✕ {t('common.cancel')}
        </button>
        <h1 className="text-lg font-black">{initial ? t('entry.editTitle', { n: roundNumber }) : t('board.round', { n: roundNumber })}</h1>
        <button onClick={save} className="rounded-xl px-2 py-2 font-semibold text-accent hover:text-accent">
          {t('common.save')}
        </button>
      </header>

      {/* Spieler-Tabs */}
      <nav className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-3">
        {players.map((p, i) => {
          const s = draftToScore(drafts[p.id])
          const active = i === step
          return (
            <button
              key={p.id}
              onClick={() => setStep(i)}
              className={`flex shrink-0 flex-col items-center rounded-xl px-3 py-1.5 ${
                active ? 'bg-amber-400 text-ink' : 'bg-slate-800 text-slate-300'
              }`}
            >
              <span className="max-w-20 truncate text-xs font-semibold">{p.name}</span>
              <span className="text-lg leading-tight font-black tabular-nums">
                {isEmptyDraft(drafts[p.id]) ? '–' : s.busted ? '✗' : s.points}
              </span>
            </button>
          )
        })}
      </nav>

      <div className="flex items-center justify-between">
        <h2 className="truncate text-2xl font-black">{player.name}</h2>
        <div className="flex rounded-xl bg-slate-800 p-1 text-sm font-semibold">
          {(['cards', 'manual'] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`rounded-lg px-3 py-1.5 ${draft.mode === m ? 'bg-slate-600 text-white' : 'text-slate-400'}`}
            >
              {m === 'cards' ? t('entry.modeCards') : t('entry.modeNumber')}
            </button>
          ))}
        </div>
      </div>

      <div className={`mt-4 flex flex-col gap-5 ${draft.hand.busted ? 'opacity-40' : ''}`}>
        {draft.mode === 'cards' ? (
          <>
            <section>
              <h3 className="mb-2 text-xs font-semibold tracking-wide text-slate-400 uppercase">
                {t('entry.numberCards', { count: draft.hand.numbers.length, max: FLIP7_COUNT })}
              </h3>
              <div className="grid grid-cols-5 gap-2">
                {NUMBER_CARDS.map((n) => {
                  const on = draft.hand.numbers.includes(n)
                  return (
                    <button
                      key={n}
                      disabled={!on && numbersFull}
                      onClick={() => setHand((h) => ({ ...h, numbers: toggle(h.numbers, n) }))}
                      className={`aspect-[3/4] rounded-xl text-2xl font-black transition active:scale-95 disabled:opacity-25 ${
                        on
                          ? `bg-sky-400 text-ink shadow-md shadow-sky-400/30 ${SELECTED}`
                          : 'bg-slate-800 text-slate-200'
                      }`}
                    >
                      {n}
                    </button>
                  )
                })}
              </div>
            </section>

            <section>
              <h3 className="mb-2 text-xs font-semibold tracking-wide text-slate-400 uppercase">{t('entry.bonusCards')}</h3>
              <div className="grid grid-cols-6 gap-2">
                <button
                  onClick={() => setHand((h) => ({ ...h, doubled: !h.doubled }))}
                  className={`rounded-xl py-3 text-lg font-black transition active:scale-95 ${
                    draft.hand.doubled ? `bg-fuchsia-400 text-ink ${SELECTED}` : 'bg-slate-800 text-fuchsia-300'
                  }`}
                >
                  x2
                </button>
                {BONUS_CARDS.map((b) => {
                  const on = draft.hand.bonuses.includes(b)
                  return (
                    <button
                      key={b}
                      onClick={() => setHand((h) => ({ ...h, bonuses: toggle(h.bonuses, b) }))}
                      className={`rounded-xl py-3 text-lg font-black transition active:scale-95 ${
                        on ? `bg-emerald-400 text-ink ${SELECTED}` : 'bg-slate-800 text-emerald-300'
                      }`}
                    >
                      +{b}
                    </button>
                  )
                })}
              </div>
            </section>
          </>
        ) : (
          <section>
            <label className="mb-2 block text-xs font-semibold tracking-wide text-slate-400 uppercase">
              {t('entry.roundPoints')}
            </label>
            <input
              key={player.id}
              autoFocus
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              value={draft.manual}
              disabled={draft.hand.busted}
              onChange={(e) =>
                setDraft(player.id, (d) => ({ ...d, manual: e.target.value.replace(/\D/g, '').slice(0, 4) }))
              }
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  if (isLast) save()
                  else setStep(step + 1)
                }
              }}
              placeholder="0"
              className="w-full rounded-2xl bg-slate-800 px-4 py-5 text-center text-5xl font-black tabular-nums outline-none focus:ring-2 focus:ring-amber-400"
            />
          </section>
        )}
      </div>

      <div className="mt-5 flex gap-2">
        <button
          onClick={() => setHand((h) => ({ ...h, busted: !h.busted }))}
          className={`flex-1 rounded-xl py-3 text-lg font-black active:scale-95 ${
            draft.hand.busted ? 'bg-rose-500 text-white' : 'bg-slate-800 text-rose-400'
          }`}
        >
          {draft.hand.busted ? t('entry.busted') : t('entry.bust')}
        </button>
        <button
          onClick={resetCurrent}
          disabled={isEmptyDraft(draft)}
          className="flex-1 rounded-xl bg-slate-800 py-3 text-lg font-black text-slate-200 active:scale-95 disabled:opacity-30"
        >
          ↺ {t('entry.reset')}
        </button>
      </div>

      {/* Ergebnis */}
      <div className="mt-5 rounded-2xl bg-slate-900 px-4 py-4 text-center">
        {draft.mode === 'cards' && breakdown.flip7 && (
          <p className="mb-1 text-lg font-black text-accent">{t('entry.flip7Bonus')}</p>
        )}
        {draft.mode === 'cards' && (
          <p className="text-sm text-slate-400 tabular-nums">{formatBreakdown(breakdown)}</p>
        )}
        <p className={`text-5xl font-black tabular-nums ${score.busted ? 'text-rose-400' : 'text-white'}`}>
          {score.points}
        </p>
      </div>

      <div className="sticky bottom-0 mt-auto flex gap-2 bg-gradient-to-t from-slate-950 via-slate-950 to-transparent pt-6 safe-bottom">
        <button
          onClick={() => setStep(step - 1)}
          disabled={step === 0}
          className="rounded-2xl bg-slate-800 px-5 py-4 text-lg font-bold text-slate-300 disabled:opacity-30"
        >
          ←
        </button>
        {isLast ? (
          <button
            onClick={save}
            className="flex-1 rounded-2xl bg-amber-400 py-4 text-xl font-black text-ink shadow-lg shadow-amber-400/20"
          >
            {t('entry.saveRound')}
          </button>
        ) : (
          <button
            onClick={() => setStep(step + 1)}
            className="flex-1 rounded-2xl bg-sky-400 py-4 text-xl font-black text-ink"
          >
            {t('entry.next', { name: players[step + 1].name })}
          </button>
        )}
      </div>
    </div>
  )
}
