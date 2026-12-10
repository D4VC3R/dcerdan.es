export interface Point {
  readonly x: number
  readonly y: number
}

export const CENTERED: Point = { x: 0, y: 0 }

export interface GazeLimits {
  readonly maxX: number
  readonly maxY: number
}

/** Distancia en píxeles de pantalla a partir de la cual la mirada está del todo desviada. */
export const GAZE_SATURATION = 240

/** Desplazamiento entero de las pupilas hacia el puntero, mayor cuanto más lejos está. */
export const computeGaze = (
  center: Point,
  pointer: Point,
  limits: GazeLimits,
  saturation: number = GAZE_SATURATION,
): Point => {
  const dx = pointer.x - center.x
  const dy = pointer.y - center.y
  const distance = Math.hypot(dx, dy)

  if (distance === 0) return CENTERED

  const strength = Math.min(distance / saturation, 1)

  return {
    x: Math.round((dx / distance) * strength * limits.maxX),
    y: Math.round((dy / distance) * strength * limits.maxY),
  }
}
