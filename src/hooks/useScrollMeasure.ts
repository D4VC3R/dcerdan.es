import { useEffect } from 'react'

/**
 * Llama a measure al montar y en cada scroll o cambio de tamaño de la ventana, como
 * mucho una vez por fotograma. measure tiene que ser estable (useCallback).
 */
export const useScrollMeasure = (measure: () => void): void => {
  useEffect(() => {
    let frame = 0

    const run = (): void => {
      frame = 0
      measure()
    }

    const schedule = (): void => {
      if (frame === 0) frame = requestAnimationFrame(run)
    }

    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)

    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      cancelAnimationFrame(frame)
    }
  }, [measure])
}
