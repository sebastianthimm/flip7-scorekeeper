import { describe, expect, it } from 'vitest'
import { createGame, gameReducer, type Game, type PlayerRoundScore, type Round } from './game'
import { removePlayerFromHistory, syncHistory, type ArchivedGame } from './history'
import { playerStats, records } from './stats'

const s = (points: number, extra: Partial<PlayerRoundScore> = {}): PlayerRoundScore => ({
  points,
  busted: false,
  flip7: false,
  ...extra,
})

function play(game: Game, ...rounds: PlayerRoundScore[][]): Game {
  return rounds.reduce<Game>((g, scores) => {
    const round: Round = Object.fromEntries(g.players.map((p, i) => [p.id, scores[i]]))
    return gameReducer(g, { type: 'addRound', round })!
  }, game)
}

describe('syncHistory', () => {
  const g = createGame(['Anna', 'Ben'], 100)

  it('ignoriert laufende Spiele', () => {
    const h: ArchivedGame[] = []
    expect(syncHistory(h, play(g, [s(50), s(20)]))).toBe(h)
  })

  it('trägt beendete Spiele ein und bleibt stabil', () => {
    const done = play(g, [s(60), s(20)], [s(50), s(10)])
    const h1 = syncHistory([], done, 1000)
    expect(h1).toHaveLength(1)
    expect(h1[0].winnerId).toBe(g.players[0].id)
    expect(syncHistory(h1, done, 2000)).toBe(h1)
  })

  it('aktualisiert nach Korrektur, behält finishedAt', () => {
    const done = play(g, [s(60), s(20)], [s(50), s(10)])
    const h1 = syncHistory([], done, 1000)
    const round: Round = { [g.players[0].id]: s(0), [g.players[1].id]: s(200) }
    const edited = gameReducer(done, { type: 'editRound', index: 1, round })!
    const h2 = syncHistory(h1, edited, 5000)
    expect(h2[0].winnerId).toBe(g.players[1].id)
    expect(h2[0].finishedAt).toBe(1000)
  })

  it('entfernt das Spiel, wenn es durch Undo wieder läuft', () => {
    const done = play(g, [s(60), s(20)], [s(50), s(10)])
    const h1 = syncHistory([], done)
    expect(syncHistory(h1, gameReducer(done, { type: 'undoRound' }))).toEqual([])
  })
})

describe('playerStats', () => {
  const archive = (game: Game, finishedAt: number) => syncHistory([], game, finishedAt)[0]

  const g1 = play(createGame(['Anna', 'Ben'], 100), [s(70, { flip7: true }), s(0, { busted: true })], [s(40), s(30)])
  const g2 = play(createGame(['anna ', 'Ben'], 100), [s(20), s(110)])
  const history = [archive(g1, 1), archive(g2, 2)]

  it('fasst Spieler über den Namen zusammen und zählt alles', () => {
    const stats = playerStats(history)
    const anna = stats.find((x) => x.name.trim() === 'anna')!
    expect(anna).toMatchObject({ games: 2, wins: 1, rounds: 3, points: 130, busts: 0, flip7s: 1, bestRound: 70, bestGame: 110 })
    expect(anna.avgPerRound).toBeCloseTo(130 / 3)
    const ben = stats.find((x) => x.name === 'Ben')!
    expect(ben).toMatchObject({ games: 2, wins: 1, rounds: 3, busts: 1, bestRound: 110 })
  })

  it('records findet Bestwerte', () => {
    expect(records(history)).toMatchObject({
      games: 2,
      rounds: 3,
      bestRound: { name: 'Ben', points: 110 },
      bestGame: { name: 'Anna', points: 110 },
    })
  })
})

describe('removePlayerFromHistory', () => {
  const archive = (game: Game, finishedAt: number) => syncHistory([], game, finishedAt)[0]
  const g1 = play(createGame(['Anna', 'Ben', 'Clara'], 100), [s(120), s(10), s(20)])
  const g2 = play(createGame(['Ben', 'Clara'], 100), [s(110), s(5)])
  const history = [archive(g1, 1), archive(g2, 2)]

  it('entfernt Spieler (Name ohne Groß-/Kleinschreibung) aus allen Spielen samt Rundenwerten', () => {
    const h = removePlayerFromHistory(history, 'clara')
    expect(h.every((g) => g.players.every((p) => p.name !== 'Clara'))).toBe(true)
    const claraId = g1.players[2].id
    expect(h[0].rounds[0][claraId]).toBeUndefined()
    expect(playerStats(h).map((x) => x.name).sort()).toEqual(['Anna', 'Ben'])
  })

  it('Siege anderer bleiben, gelöschter Sieger wird nicht ersetzt', () => {
    const h = removePlayerFromHistory(history, 'anna')
    expect(h[0].winnerId).toBe(g1.players[0].id)
    expect(playerStats(h).find((x) => x.name === 'Ben')!.wins).toBe(1)
  })

  it('Spiele ohne verbleibende Spieler fallen weg, unbeteiligte bleiben unverändert', () => {
    const solo = archive(play(createGame(['Zoe', 'zoe '], 50), [s(60), s(0)]), 3)
    const h = removePlayerFromHistory([...history, solo], 'zoe')
    expect(h).toHaveLength(2)
    expect(h[1]).toBe(history[1])
  })
})
