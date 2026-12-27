import type { ReactNode } from 'react'
import { useI18n } from '../i18n'

interface Props {
  title: string
  onClose: () => void
  children: ReactNode
}

/** Von unten eingeblendetes Panel (Menü, Einstellungen, …) */
export function Sheet({ title, onClose, children }: Props) {
  const { t } = useI18n()
  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center bg-black/60" onClick={onClose}>
      <div
        role="dialog"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[85dvh] w-full max-w-md overflow-y-auto rounded-t-3xl bg-slate-900 px-4 pt-3 safe-bottom"
      >
        <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-slate-700" />
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-xl font-black">{title}</h2>
          <button onClick={onClose} aria-label={t('common.close')} className="rounded-lg px-3 py-2 text-slate-400">
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

export function SheetButton({
  onClick,
  children,
  danger,
}: {
  onClick: () => void
  children: ReactNode
  danger?: boolean
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full rounded-xl bg-slate-800 px-4 py-4 text-left text-lg font-semibold hover:bg-slate-700 ${
        danger ? 'text-rose-400' : ''
      }`}
    >
      {children}
    </button>
  )
}
