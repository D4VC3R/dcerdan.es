import { describe, expect, it } from 'vitest'
import {
  AVATAR_MAP,
  AVATAR_PALETTE,
  AVATAR_SIZE,
  AVATAR_STILL_MAP,
  EYES,
  GAZE_LIMITS,
  MOUTH_CLOSED,
  MOUTH_OPEN,
  PUPIL_ORIGINS,
  PUPIL_SIZE,
} from '@/features/avatar/pixelMap'
import { pixelsToPaths } from '@/lib/pixels'

// El mapa se escribe a mano: estas comprobaciones detectan filas mal contadas.
describe('mapa del avatar', () => {
  it('es cuadrado y del tamaño declarado', () => {
    expect(AVATAR_MAP).toHaveLength(AVATAR_SIZE)

    const wrongRows = AVATAR_MAP.map((row, y) => ({ y, length: row.length })).filter(
      (row) => row.length !== AVATAR_SIZE,
    )
    expect(wrongRows).toEqual([])
  })

  it('no usa ningún carácter que falte en la paleta', () => {
    expect(() => pixelsToPaths(AVATAR_MAP, AVATAR_PALETTE)).not.toThrow()
  })

  it('deja los dos ojos en blanco, que es donde irán las pupilas', () => {
    for (const eye of EYES) {
      for (let y = eye.y; y < eye.y + eye.height; y += 1) {
        const row = AVATAR_MAP[y] ?? ''
        expect(row.slice(eye.x, eye.x + eye.width)).toBe('e'.repeat(eye.width))
      }
    }
  })

  it('mantiene la pupila dentro del ojo en todo su recorrido', () => {
    PUPIL_ORIGINS.forEach((pupil, index) => {
      const eye = EYES[index]
      expect(eye).toBeDefined()
      if (!eye) return

      expect(pupil.x - GAZE_LIMITS.maxX).toBeGreaterThanOrEqual(eye.x)
      expect(pupil.x + PUPIL_SIZE + GAZE_LIMITS.maxX).toBeLessThanOrEqual(eye.x + eye.width)
      expect(pupil.y - GAZE_LIMITS.maxY).toBeGreaterThanOrEqual(eye.y)
      expect(pupil.y + PUPIL_SIZE + GAZE_LIMITS.maxY).toBeLessThanOrEqual(eye.y + eye.height)
    })
  })

  it('pinta las pupilas en el avatar quieto, que es el de los iconos y Open Graph', () => {
    const pupilCells = PUPIL_ORIGINS.flatMap((pupil) =>
      Array.from({ length: pupil.height }, (_, dy) =>
        Array.from({ length: pupil.width }, (_, dx) => ({ x: pupil.x + dx, y: pupil.y + dy })),
      ).flat(),
    )

    for (const { x, y } of pupilCells) {
      expect(AVATAR_STILL_MAP[y]?.charAt(x)).toBe('p')
    }
    expect(AVATAR_PALETTE.p).toBe('var(--color-avatar-pupil)')

    // Fuera de las pupilas, el dibujo es el mismo.
    const changed = AVATAR_MAP.flatMap((row, y) =>
      Array.from({ length: row.length }, (_, x) => ({ x, y })).filter(
        (cell) => AVATAR_STILL_MAP[y]?.charAt(cell.x) !== row.charAt(cell.x),
      ),
    )
    expect(changed).toHaveLength(pupilCells.length)
  })

  it('coloca la boca abierta encima de la cerrada', () => {
    expect(MOUTH_OPEN.x).toBe(MOUTH_CLOSED.x)
    expect(MOUTH_OPEN.width).toBe(MOUTH_CLOSED.width)
    expect(MOUTH_OPEN.y).toBeLessThan(MOUTH_CLOSED.y)
    expect(MOUTH_OPEN.y + MOUTH_OPEN.height).toBeGreaterThan(MOUTH_CLOSED.y)
  })

  it('se pinta con un solo trazo por color, no con un nodo por píxel', () => {
    const paths = pixelsToPaths(AVATAR_MAP, AVATAR_PALETTE)

    expect(paths.length).toBeLessThanOrEqual(Object.keys(AVATAR_PALETTE).length)
  })
})
