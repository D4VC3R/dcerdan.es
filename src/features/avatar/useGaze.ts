import { useEffect, useState, type RefObject } from 'react'
import { CENTERED, gazeFromBox, type GazeConfig, type Point } from '@/features/avatar/gaze'

/**
 * Mirada según el puntero, recalculada como mucho una vez por fotograma.
 * `config` debe ser una constante: si cambia de referencia, el efecto se vuelve a montar.
 */
export const useGaze = (
  elementRef: RefObject<SVGSVGElement | null>,
  config: GazeConfig,
  enabled: boolean,
): Point => {
  const [gaze, setGaze] = useState<Point>(CENTERED)

  useEffect(() => {
    if (!enabled) return

    let frame = 0
    let pointer: Point | null = null

    const update = (): void => {
      frame = 0
      const element = elementRef.current
      if (!element || !pointer) return

      const next = gazeFromBox(element.getBoundingClientRect(), pointer, config)

      // Solo se vuelve a renderizar si la pupila cambia de píxel.
      setGaze((current) => (current.x === next.x && current.y === next.y ? current : next))
    }

    const onPointerMove = (event: PointerEvent): void => {
      pointer = { x: event.clientX, y: event.clientY }
      if (frame === 0) frame = requestAnimationFrame(update)
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      if (frame !== 0) cancelAnimationFrame(frame)
    }
  }, [elementRef, config, enabled])

  return enabled ? gaze : CENTERED
}
