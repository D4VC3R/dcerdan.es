import type { Dialog, DialogTrigger } from '@/data/types'
import type { Locale } from '@/i18n/locales'

/** Cola de diálogos del avatar. Módulo puro: el reloj y el azar entran por parámetro. */

export type DialogPriority = 'random' | 'interaction'

/** Disparadores que no nacen de una acción de la visita. */
const RANDOM_TRIGGERS: readonly DialogTrigger[] = ['idle']

export const priorityOf = (trigger: DialogTrigger): DialogPriority =>
  RANDOM_TRIGGERS.includes(trigger) ? 'random' : 'interaction'

export const MIN_VISIBLE_MS = 2600
export const MAX_VISIBLE_MS = 9000
export const MS_PER_CHARACTER = 55
export const RANDOM_MIN_GAP_MS = 25000
export const RANDOM_MAX_GAP_MS = 40000

/** Tiempo mínimo en pantalla, proporcional a lo que cuesta leer el texto. */
export const visibleDuration = (text: string): number =>
  Math.min(Math.max(text.length * MS_PER_CHARACTER, MIN_VISIBLE_MS), MAX_VISIBLE_MS)

export interface ActiveDialog {
  readonly dialog: Dialog
  readonly priority: DialogPriority
  readonly endsAt: number
}

export interface QueueState {
  readonly active: ActiveDialog | null
  /** Ids ya mostrados, por categoría. La categoría es disparador + objetivo. */
  readonly seen: Readonly<Record<string, readonly string[]>>
  readonly nextRandomAt: number
}

export type Random = () => number

/** Lo que la cola necesita de fuera: el contenido, el idioma, la hora y el azar. */
export interface QueueEnv {
  readonly dialogs: readonly Dialog[]
  readonly locale: Locale
  readonly now: number
  readonly random: Random
}

type Clock = Pick<QueueEnv, 'now' | 'random'>

export interface DialogRequest {
  readonly trigger: DialogTrigger
  readonly targetId?: string
}

const categoryOf = (trigger: DialogTrigger, targetId?: string): string =>
  `${trigger}:${targetId ?? ''}`

const randomGap = (random: Random): number =>
  RANDOM_MIN_GAP_MS + random() * (RANDOM_MAX_GAP_MS - RANDOM_MIN_GAP_MS)

const weightedPick = (pool: readonly Dialog[], random: Random): Dialog => {
  const total = pool.reduce((sum, dialog) => sum + (dialog.weight ?? 1), 0)
  let threshold = random() * total

  for (const dialog of pool) {
    threshold -= dialog.weight ?? 1
    if (threshold <= 0) return dialog
  }

  // Solo se llega aquí por redondeo en coma flotante.
  const last = pool.at(-1)
  if (!last) throw new Error('weightedPick necesita al menos un diálogo')
  return last
}

export const createQueue = ({ now, random }: Clock): QueueState => ({
  active: null,
  seen: {},
  nextRandomAt: now + randomGap(random),
})

export const request = (
  state: QueueState,
  { trigger, targetId }: DialogRequest,
  { dialogs, locale, now, random }: QueueEnv,
): QueueState => {
  const priority = priorityOf(trigger)

  // Un aleatorio nunca pisa lo que ya está en pantalla.
  if (priority === 'random' && state.active !== null) return state

  const all = dialogs.filter((dialog) => dialog.trigger === trigger && dialog.targetId === targetId)
  if (all.length === 0) return state

  const category = categoryOf(trigger, targetId)
  const seen = state.seen[category] ?? []

  let base = seen
  let pool = all.filter((dialog) => !seen.includes(dialog.id))

  if (pool.length === 0) {
    // Agotada la categoría, se reinicia dejando fuera el último que salió para
    // que no aparezca dos veces seguidas.
    const last = seen.at(-1)
    base = last === undefined ? [] : [last]
    pool = all.filter((dialog) => !base.includes(dialog.id))
    if (pool.length === 0) {
      // La categoría tiene un solo mensaje: no queda otra que repetirlo.
      base = []
      pool = all
    }
  }

  const chosen = weightedPick(pool, random)

  return {
    ...state,
    active: {
      dialog: chosen,
      priority,
      endsAt: now + visibleDuration(chosen.text[locale]),
    },
    seen: { ...state.seen, [category]: [...base, chosen.id] },
  }
}

export const dismiss = (state: QueueState, { now, random }: Clock): QueueState =>
  state.active === null ? state : { ...state, active: null, nextRandomAt: now + randomGap(random) }

/** Cierra lo que haya caducado y suelta un aleatorio cuando toca. */
export const tick = (state: QueueState, env: QueueEnv): QueueState => {
  if (state.active) {
    if (env.now < state.active.endsAt) return state
    return dismiss(state, env)
  }

  if (env.now < state.nextRandomAt) return state

  return request(state, { trigger: 'idle' }, env)
}
