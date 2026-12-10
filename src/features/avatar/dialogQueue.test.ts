import { describe, expect, it } from 'vitest'
import {
  createQueue,
  dismiss,
  MAX_VISIBLE_MS,
  MIN_VISIBLE_MS,
  RANDOM_MAX_GAP_MS,
  RANDOM_MIN_GAP_MS,
  request,
  tick,
  visibleDuration,
  type QueueEnv,
  type QueueState,
  type Random,
} from '@/features/avatar/dialogQueue'
import type { Dialog } from '@/data/types'

const say = (id: string, extra: Partial<Dialog> = {}): Dialog => ({
  id,
  trigger: 'idle',
  text: { es: `Mensaje ${id}`, en: `Message ${id}` },
  ...extra,
})

const DIALOGS: readonly Dialog[] = [
  say('idle-1'),
  say('idle-2'),
  say('idle-3'),
  say('kudos-1', { trigger: 'project', targetId: 'kudos' }),
  say('kudos-2', { trigger: 'project', targetId: 'kudos' }),
  say('react-1', { trigger: 'stack', targetId: 'react' }),
]

/** Azar fijo: siempre el mismo valor, para que los tests sean deterministas. */
const fixedRandom =
  (value = 0.5): Random =>
  () =>
    value

/** Va devolviendo los valores de la lista, y repite el último al agotarse. */
const sequence = (values: readonly number[]): Random => {
  let index = 0
  return () => values[Math.min(index++, values.length - 1)] ?? 0
}

/** Entorno de la cola en el instante `now`, con los diálogos de prueba en español. */
const env = (now: number, random: Random = fixedRandom()): QueueEnv => ({
  dialogs: DIALOGS,
  locale: 'es',
  now,
  random,
})

const activeId = (state: QueueState): string | undefined => state.active?.dialog.id

describe('visibleDuration', () => {
  it('crece con la longitud del texto', () => {
    expect(visibleDuration('x'.repeat(100))).toBeGreaterThan(visibleDuration('x'.repeat(50)))
  })

  it('no baja del mínimo ni sube del máximo', () => {
    expect(visibleDuration('ok')).toBe(MIN_VISIBLE_MS)
    expect(visibleDuration('x'.repeat(1000))).toBe(MAX_VISIBLE_MS)
  })
})

describe('prioridades', () => {
  it('un mensaje de interacción interrumpe a uno aleatorio', () => {
    const withRandom = request(createQueue(env(0)), { trigger: 'idle' }, env(0))
    expect(activeId(withRandom)).toMatch(/^idle-/)

    const interrupted = request(withRandom, { trigger: 'project', targetId: 'kudos' }, env(100))
    expect(activeId(interrupted)).toMatch(/^kudos-/)
  })

  it('un mensaje aleatorio no interrumpe a uno de interacción', () => {
    const hovering = request(createQueue(env(0)), { trigger: 'project', targetId: 'kudos' }, env(0))

    const after = request(hovering, { trigger: 'idle' }, env(100))

    expect(after).toBe(hovering)
  })

  it('un mensaje aleatorio tampoco interrumpe a otro aleatorio', () => {
    const first = request(createQueue(env(0)), { trigger: 'idle' }, env(0))

    const second = request(first, { trigger: 'idle' }, env(100))

    expect(second).toBe(first)
  })

  it('una interacción sí releva a otra: vale el último sitio donde has pasado', () => {
    const onKudos = request(createQueue(env(0)), { trigger: 'project', targetId: 'kudos' }, env(0))

    const onReact = request(onKudos, { trigger: 'stack', targetId: 'react' }, env(100))

    expect(activeId(onReact)).toBe('react-1')
  })
})

describe('no repetición', () => {
  it('recorre toda la categoría antes de repetir ninguno', () => {
    let state = createQueue(env(0))
    const shown: string[] = []
    // Con este azar la elección recae en distintos elementos según el tamaño
    // del grupo, que es justo lo que interesa comprobar.
    const random = sequence([0.1, 0.9, 0.5, 0.2, 0.8, 0.4])

    for (let round = 0; round < 3; round += 1) {
      state = request(state, { trigger: 'idle' }, env(round * 100, random))
      const id = activeId(state)
      if (id) shown.push(id)
      state = dismiss(state, env(round * 100 + 1, random))
    }

    expect(new Set(shown).size).toBe(3)
  })

  it('al reiniciar la categoría no repite el último que salió', () => {
    let state = createQueue(env(0))
    const random = sequence([0.1, 0.5, 0.9, 0.1, 0.5, 0.9])
    const shown: string[] = []

    for (let round = 0; round < 6; round += 1) {
      state = request(state, { trigger: 'idle' }, env(round * 100, random))
      const id = activeId(state)
      if (id) shown.push(id)
      state = dismiss(state, env(round * 100 + 1, random))
    }

    const repeatedInARow = shown.filter((id, index) => index > 0 && id === shown[index - 1])
    expect(repeatedInARow).toEqual([])
  })

  it('lleva la cuenta por separado en cada categoría', () => {
    let state = createQueue(env(0))
    state = request(state, { trigger: 'idle' }, env(0))
    state = dismiss(state, env(1))
    state = request(state, { trigger: 'project', targetId: 'kudos' }, env(2))

    expect(Object.keys(state.seen).sort()).toEqual(['idle:', 'project:kudos'])
  })

  it('con un solo mensaje en la categoría, lo repite en vez de callarse', () => {
    let state = createQueue(env(0))

    state = request(state, { trigger: 'stack', targetId: 'react' }, env(0))
    expect(activeId(state)).toBe('react-1')

    state = dismiss(state, env(1))
    state = request(state, { trigger: 'stack', targetId: 'react' }, env(2))
    expect(activeId(state)).toBe('react-1')
  })
})

describe('tiempos', () => {
  it('mantiene el mensaje hasta que cumple su tiempo en pantalla', () => {
    const state = request(createQueue(env(0)), { trigger: 'project', targetId: 'kudos' }, env(0))
    const endsAt = state.active?.endsAt ?? 0

    expect(tick(state, env(endsAt - 1)).active).not.toBeNull()
    expect(tick(state, env(endsAt)).active).toBeNull()
  })

  it('espera entre 25 y 40 segundos antes del siguiente aleatorio', () => {
    for (const value of [0, 0.5, 1]) {
      const queue = createQueue(env(0, fixedRandom(value)))

      expect(queue.nextRandomAt).toBeGreaterThanOrEqual(RANDOM_MIN_GAP_MS)
      expect(queue.nextRandomAt).toBeLessThanOrEqual(RANDOM_MAX_GAP_MS)
    }
  })

  it('no suelta el aleatorio antes de que venza la espera', () => {
    const queue = createQueue(env(0))

    expect(tick(queue, env(queue.nextRandomAt - 1)).active).toBeNull()
    expect(tick(queue, env(queue.nextRandomAt)).active).not.toBeNull()
  })

  it('vuelve a contar la espera desde que se cierra el mensaje', () => {
    const shown = request(createQueue(env(0)), { trigger: 'project', targetId: 'kudos' }, env(0))
    const closedAt = 50000
    const closed = dismiss(shown, env(closedAt))

    expect(closed.nextRandomAt).toBeGreaterThanOrEqual(closedAt + RANDOM_MIN_GAP_MS)
  })
})

describe('casos sin contenido', () => {
  it('deja el estado como estaba si no hay ningún mensaje para ese disparador', () => {
    const queue = createQueue(env(0))

    expect(request(queue, { trigger: 'project', targetId: 'inventado' }, env(0))).toBe(queue)
    expect(request(queue, { trigger: 'welcome' }, env(0))).toBe(queue)
  })

  it('cerrar cuando no hay nada abierto no cambia nada', () => {
    const queue = createQueue(env(0))

    expect(dismiss(queue, env(100))).toBe(queue)
  })
})
