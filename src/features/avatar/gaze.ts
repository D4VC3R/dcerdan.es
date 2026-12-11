export interface Point {
  readonly x: number
  readonly y: number
}

export const CENTERED: Point = { x: 0, y: 0 }

export interface GazeLimits {
  readonly maxX: number
  readonly maxY: number
}

/** Desplazamiento entero de las pupilas hacia el puntero, mayor cuanto más lejos está. */
export const computeGaze = (
  center: Point,
  pointer: Point,
  limits: GazeLimits,
  saturation: number,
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

/** Lo que necesita la mirada de un dibujo concreto. Todo va en píxeles del mapa. */
export interface GazeConfig {
  readonly limits: GazeLimits
  /** Desde dónde se mira: el punto entre los dos ojos. */
  readonly anchor: Point
  /** Distancia a partir de la cual la mirada está del todo desviada. */
  readonly saturation: number
  /** Lado del mapa. */
  readonly size: number
}

export interface ScreenBox {
  readonly left: number
  readonly top: number
  readonly width: number
}

/**
 * Mirada hacia el puntero según dónde y a qué tamaño está pintado el dibujo. Se mide
 * desde los ojos y a escala del dibujo: con una distancia fija en píxeles de pantalla,
 * el puntero nunca llegaba lo bastante por debajo de un avatar pegado al borde de abajo.
 */
export const gazeFromBox = (box: ScreenBox, pointer: Point, config: GazeConfig): Point => {
  const scale = box.width / config.size
  const center = { x: box.left + config.anchor.x * scale, y: box.top + config.anchor.y * scale }
  return computeGaze(center, pointer, config.limits, config.saturation * scale)
}
