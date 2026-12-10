import { useEffect, useState, type RefObject } from 'react'
import { CENTERED, computeGaze, type GazeLimits, type Point } from '@/features/avatar/gaze'

/**
 * Mirada según el puntero, recalculada como mucho una vez por fotograma.
 * `limits` debe ser una constante: si cambia de referencia, el efecto se vuelve a montar.
 */
export const useGaze = (
  elementRef: RefObject<SVGSVGElement | null>,
  limits: GazeLimits,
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

      const box = element.getBoundingClientRect()
      const center = { x: box.left + box.width / 2, y: box.top + box.height / 2 }
      const next = computeGaze(center, pointer, limits)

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
  }, [elementRef, limits, enabled])

  return enabled ? gaze : CENTERED
}
