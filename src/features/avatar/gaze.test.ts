import { describe, expect, it } from 'vitest'
import { computeGaze, gazeFromBox } from '@/features/avatar/gaze'
import { AVATAR_SIZE, GAZE, MOUTH_CLOSED } from '@/features/avatar/pixelMap'

const CENTER = { x: 500, y: 400 }
const LIMITS = { maxX: 2, maxY: 1 }
const SATURATION = 200

describe('computeGaze', () => {
  it('no desvía la mirada si el puntero está justo en el centro', () => {
    expect(computeGaze(CENTER, CENTER, LIMITS, SATURATION)).toEqual({ x: 0, y: 0 })
  })

  it('mira del todo a los lados cuando el puntero está lejos', () => {
    expect(computeGaze(CENTER, { x: 1200, y: 400 }, LIMITS, SATURATION)).toEqual({ x: 2, y: 0 })
    expect(computeGaze(CENTER, { x: 0, y: 400 }, LIMITS, SATURATION)).toEqual({ x: -2, y: 0 })
  })

  it('mira del todo arriba y abajo cuando el puntero está lejos', () => {
    expect(computeGaze(CENTER, { x: 500, y: 0 }, LIMITS, SATURATION)).toEqual({ x: 0, y: -1 })
    expect(computeGaze(CENTER, { x: 500, y: 1000 }, LIMITS, SATURATION)).toEqual({ x: 0, y: 1 })
  })

  it('no se pasa del límite por lejos que esté el puntero', () => {
    const far = computeGaze(CENTER, { x: 99999, y: 99999 }, LIMITS, SATURATION)

    expect(Math.abs(far.x)).toBeLessThanOrEqual(LIMITS.maxX)
    expect(Math.abs(far.y)).toBeLessThanOrEqual(LIMITS.maxY)
  })

  it('desvía menos cuando el puntero está cerca', () => {
    // A un cuarto del radio de saturación: 0.25 * 2 = 0.5, que redondea a 1.
    const near = computeGaze(CENTER, { x: 550, y: 400 }, LIMITS, SATURATION)
    expect(near).toEqual({ x: 1, y: 0 })

    // A un décimo: 0.1 * 2 = 0.2, que redondea a 0.
    const veryNear = computeGaze(CENTER, { x: 520, y: 400 }, LIMITS, SATURATION)
    expect(veryNear).toEqual({ x: 0, y: 0 })
  })

  it('reparte el desplazamiento entre los dos ejes en diagonal', () => {
    // A 45 grados y lejos: cada eje recibe la fracción 1/raíz(2) de su límite.
    // En x, 2 * 0.707 = 1.41, que redondea a 1; en y, 1 * 0.707 redondea a 1.
    expect(computeGaze(CENTER, { x: 1000, y: 900 }, LIMITS, SATURATION)).toEqual({ x: 1, y: 1 })
  })

  it('devuelve píxeles enteros, nunca fracciones', () => {
    const points = [
      { x: 517, y: 433 },
      { x: 480, y: 390 },
      { x: 900, y: 120 },
    ]

    for (const pointer of points) {
      const gaze = computeGaze(CENTER, pointer, LIMITS, SATURATION)
      expect(Number.isInteger(gaze.x)).toBe(true)
      expect(Number.isInteger(gaze.y)).toBe(true)
    }
  })
})

describe('gazeFromBox', () => {
  // El avatar a 128px en la esquina de abajo a la derecha de una pantalla de 1280x800.
  const BOX = { left: 1136, top: 656, width: 128 }
  const scale = BOX.width / AVATAR_SIZE
  const toScreen = (x: number, y: number) => ({ x: BOX.left + x * scale, y: BOX.top + y * scale })

  it('mira hacia abajo con el puntero sobre la boca', () => {
    const mouth = toScreen(MOUTH_CLOSED.x + MOUTH_CLOSED.width / 2, MOUTH_CLOSED.y + 0.5)

    expect(gazeFromBox(BOX, mouth, GAZE)).toEqual({ x: 0, y: 1 })
  })

  it('mira hacia arriba con el puntero sobre el pelo', () => {
    expect(gazeFromBox(BOX, toScreen(GAZE.anchor.x, 2), GAZE)).toEqual({ x: 0, y: -1 })
  })

  it('mira al frente con el puntero entre los ojos', () => {
    expect(gazeFromBox(BOX, toScreen(GAZE.anchor.x, GAZE.anchor.y), GAZE)).toEqual({ x: 0, y: 0 })
  })

  it('escala con el tamaño del dibujo', () => {
    const small = { left: 0, top: 0, width: 64 }
    const belowChin = { x: (GAZE.anchor.x * 64) / AVATAR_SIZE, y: (GAZE.anchor.y + 8) * 2 }

    expect(gazeFromBox(small, belowChin, GAZE)).toEqual({ x: 0, y: 1 })
  })
})
