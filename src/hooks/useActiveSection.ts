import { useCallback, useState } from 'react'
import { useScrollMeasure } from '@/hooks/useScrollMeasure'
import { sectionAtLine } from '@/lib/progress'

/** La línea de lectura, a este tanto por uno del alto de la ventana. */
const READING_LINE = 0.4

/**
 * Id del apartado que se está leyendo: el último cuyo principio ha pasado la línea
 * de lectura. Por encima del primero, ninguno.
 */
export const useActiveSection = (ids: readonly string[]): string | null => {
  const [active, setActive] = useState<string | null>(null)

  const measure = useCallback(() => {
    const tops = ids.flatMap((id) => {
      const element = document.getElementById(id)
      return element ? [{ id, top: element.getBoundingClientRect().top }] : []
    })
    setActive(sectionAtLine(tops, window.innerHeight * READING_LINE))
  }, [ids])

  useScrollMeasure(measure)

  return active
}
