import { describe, expect, it } from 'vitest'
import type { AchievementId } from '@/data/types'
import {
  achievementsReducer,
  hasToured,
  parseUnlocked,
  serializeUnlocked,
  TOUR_ROUTES,
  unlock,
  type AchievementsState,
} from '@/features/achievements/achievements'

const KNOWN: readonly AchievementId[] = ['tourist', 'theme', 'sound']

const EMPTY: AchievementsState = { unlocked: new Set(), queue: [], visited: new Set() }

describe('parseUnlocked', () => {
  it('lee los ids guardados', () => {
    expect([...parseUnlocked('["theme","sound"]', KNOWN)]).toEqual(['theme', 'sound'])
  })

  it('ignora los ids que ya no existen', () => {
    expect([...parseUnlocked('["theme","retirado"]', KNOWN)]).toEqual(['theme'])
  })

  it('sin nada guardado, o con un valor roto, no hay ninguno', () => {
    expect(parseUnlocked(null, KNOWN).size).toBe(0)
    expect(parseUnlocked('{roto', KNOWN).size).toBe(0)
    expect(parseUnlocked('{"theme":true}', KNOWN).size).toBe(0)
  })

  it('lee lo que escribe serializeUnlocked', () => {
    const unlocked = new Set<AchievementId>(['sound', 'tourist'])
    expect(parseUnlocked(serializeUnlocked(unlocked), KNOWN)).toEqual(unlocked)
  })
})

describe('unlock', () => {
  it('añade un logro nuevo y lo marca como nuevo', () => {
    const { next, isNew } = unlock(new Set(), 'theme')

    expect(isNew).toBe(true)
    expect(next.has('theme')).toBe(true)
  })

  it('un logro repetido deja el conjunto igual', () => {
    const unlocked = new Set<AchievementId>(['theme'])
    const { next, isNew } = unlock(unlocked, 'theme')

    expect(isNew).toBe(false)
    expect(next).toBe(unlocked)
  })
})

describe('hasToured', () => {
  it('solo es cierto con todas las secciones visitadas', () => {
    expect(hasToured(new Set(TOUR_ROUTES.slice(1)))).toBe(false)
    expect(hasToured(new Set(TOUR_ROUTES))).toBe(true)
  })
})

describe('achievementsReducer', () => {
  it('al desbloquear un logro nuevo lo pone en la cola de avisos', () => {
    const state = achievementsReducer(EMPTY, { type: 'unlock', id: 'theme' })

    expect(state.unlocked.has('theme')).toBe(true)
    expect(state.queue).toEqual(['theme'])
  })

  it('un logro repetido no vuelve a avisar', () => {
    const once = achievementsReducer(EMPTY, { type: 'unlock', id: 'theme' })
    const dismissed = achievementsReducer(once, { type: 'dismiss' })

    expect(achievementsReducer(dismissed, { type: 'unlock', id: 'theme' })).toBe(dismissed)
  })

  it('cerrar un aviso pasa al siguiente', () => {
    const two = [
      { type: 'unlock', id: 'theme' },
      { type: 'unlock', id: 'sound' },
    ] as const
    const state = two.reduce(achievementsReducer, EMPTY)

    expect(achievementsReducer(state, { type: 'dismiss' }).queue).toEqual(['sound'])
  })

  it('con la última sección visitada desbloquea "Turista"', () => {
    const state = TOUR_ROUTES.reduce(
      (current, route) => achievementsReducer(current, { type: 'visit', route }),
      EMPTY,
    )

    expect(state.unlocked.has('tourist')).toBe(true)
    expect(state.queue).toEqual(['tourist'])
  })
})
