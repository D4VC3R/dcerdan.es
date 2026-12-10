import type { RouteKey } from '@/app/routes'
import type { AchievementId } from '@/data/types'

/** Lógica de los logros. Módulo puro: lo guardado y la navegación entran por parámetro. */

export type Unlocked = ReadonlySet<AchievementId>

/** Los ids guardados que siguen existiendo. Un valor roto cuenta como ninguno. */
export const parseUnlocked = (raw: string | null, known: readonly AchievementId[]): Unlocked => {
  if (raw === null) return new Set()

  try {
    const value: unknown = JSON.parse(raw)
    if (!Array.isArray(value)) return new Set()
    return new Set(known.filter((id) => value.includes(id)))
  } catch {
    return new Set()
  }
}

export const serializeUnlocked = (unlocked: Unlocked): string => JSON.stringify([...unlocked])

export const unlock = (
  unlocked: Unlocked,
  id: AchievementId,
): { readonly next: Unlocked; readonly isNew: boolean } =>
  unlocked.has(id)
    ? { next: unlocked, isNew: false }
    : { next: new Set([...unlocked, id]), isNew: true }

/** Las secciones que hay que visitar para "Turista". */
export const TOUR_ROUTES: readonly RouteKey[] = ['home', 'projects', 'about', 'stack', 'contact']

export const hasToured = (visited: ReadonlySet<RouteKey>): boolean =>
  TOUR_ROUTES.every((route) => visited.has(route))

export interface AchievementsState {
  readonly unlocked: Unlocked
  /** Avisos pendientes. Se enseña el primero. */
  readonly queue: readonly AchievementId[]
  /** Secciones visitadas en esta visita. */
  readonly visited: ReadonlySet<RouteKey>
}

export type AchievementsAction =
  | { readonly type: 'unlock'; readonly id: AchievementId }
  | { readonly type: 'dismiss' }
  | { readonly type: 'visit'; readonly route: RouteKey }

const unlockIn = (state: AchievementsState, id: AchievementId): AchievementsState => {
  const { next, isNew } = unlock(state.unlocked, id)
  return isNew ? { ...state, unlocked: next, queue: [...state.queue, id] } : state
}

export const achievementsReducer = (
  state: AchievementsState,
  action: AchievementsAction,
): AchievementsState => {
  switch (action.type) {
    case 'unlock':
      return unlockIn(state, action.id)

    case 'dismiss':
      return state.queue.length === 0 ? state : { ...state, queue: state.queue.slice(1) }

    case 'visit': {
      if (state.visited.has(action.route)) return state
      const visited = new Set([...state.visited, action.route])
      const next = { ...state, visited }
      return hasToured(visited) ? unlockIn(next, 'tourist') : next
    }
  }
}
