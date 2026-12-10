import { useCallback, useState } from 'react'
import { useScrollMeasure } from '@/hooks/useScrollMeasure'
import { readingProgress } from '@/lib/progress'

/** Progreso de lectura del elemento con ese id, de 0 a 1. */
export const useReadingProgress = (targetId: string): number => {
  const [progress, setProgress] = useState(0)

  const measure = useCallback(() => {
    const target = document.getElementById(targetId)
    if (!target) return

    const { top, height } = target.getBoundingClientRect()
    setProgress(readingProgress({ top, height }, window.innerHeight))
  }, [targetId])

  useScrollMeasure(measure)

  return progress
}
