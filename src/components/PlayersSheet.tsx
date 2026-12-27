import { useState } from 'react'
import { useI18n } from '../i18n'
import { totalFor, type Game, type GameAction, type Player } from '../lib/game'
import { Sheet } from './Sheet'

interface Props {
  game: Game
  dispatch: (action: GameAction) => void
  onClose: () => void
}

export function PlayersSheet({ game, dispatch, onClose }: Props) {
  const [newName, setNewName] = useState('')
  const { t } = useI18n()
  const canRemove = game.players.length > 2

  const add = () => {
    if (!newName.trim()) return
    dispatch({ type: 'addPlayer', name: newName })
    setNewName('')
  }

  return (
    <Sheet title={t('players.title')} onClose={onClose}>
      <ul className="flex flex-col gap-2">
        {game.players.map((p, i) => (
          <PlayerRow
            key={p.id}
            player={p}
            total={totalFor(game, p.id)}
            first={i === 0}
            last={i === game.players.length - 1}
            canRemove={canRemove}
            dispatch={dispatch}
          />
        ))}
      </ul>

      <form
        className="mt-3 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault()
          add()
        }}
      >
        <input
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder={t('players.newPlaceholder')}
          autoCapitalize="words"
          className="min-w-0 flex-1 rounded-xl bg-slate-800 px-4 py-3 text-lg outline-none focus:ring-2 focus:ring-amber-400"
        />
        <button
          type="submit"
          disabled={!newName.trim()}
          className="rounded-xl bg-amber-400 px-4 font-bold text-ink disabled:bg-slate-700 disabled:text-slate-500"
        >
          {t('players.add')}
        </button>
      </form>

      <p className="mt-3 pb-3 text-xs text-slate-500">
        {t('players.hint')}
      </p>
    </Sheet>
  )
}

function PlayerRow({
  player,
  total,
  first,
  last,
  canRemove,
  dispatch,
}: {
  player: Player
  total: number
  first: boolean
  last: boolean
  canRemove: boolean
  dispatch: (action: GameAction) => void
}) {
  const [name, setName] = useState(player.name)
  const { t } = useI18n()

  const commit = () => {
    if (name.trim() && name.trim() !== player.name) dispatch({ type: 'renamePlayer', id: player.id, name })
    else setName(player.name)
  }

  return (
    <li className="flex items-center gap-2">
      <div className="flex flex-col">
        <button
          aria-label={t('players.moveUp', { name: player.name })}
          disabled={first}
          onClick={() => dispatch({ type: 'movePlayer', id: player.id, dir: -1 })}
          className="px-2 text-xs text-slate-400 disabled:opacity-20"
        >
          ▲
        </button>
        <button
          aria-label={t('players.moveDown', { name: player.name })}
          disabled={last}
          onClick={() => dispatch({ type: 'movePlayer', id: player.id, dir: 1 })}
          className="px-2 text-xs text-slate-400 disabled:opacity-20"
        >
          ▼
        </button>
      </div>
      <input
        value={name}
        aria-label={t('players.name')}
        onChange={(e) => setName(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
        className="min-w-0 flex-1 rounded-xl bg-slate-800 px-4 py-3 text-lg outline-none focus:ring-2 focus:ring-amber-400"
      />
      <span className="w-12 text-right font-bold text-slate-400 tabular-nums">{total}</span>
      <button
        aria-label={t('players.remove', { name: player.name })}
        disabled={!canRemove}
        onClick={() => {
          if (confirm(total ? t('players.confirmRemovePoints', { name: player.name, total }) : t('players.confirmRemove', { name: player.name })))
            dispatch({ type: 'removePlayer', id: player.id })
        }}
        className="rounded-lg px-3 py-3 text-slate-400 hover:text-rose-400 disabled:opacity-20"
      >
        ✕
      </button>
    </li>
  )
}
