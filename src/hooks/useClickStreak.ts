import { useCallback, useRef } from 'react'

/**
 * Devuelve la función que hay que llamar en cada clic. Al llegar a `count` clics seguidos,
 * cada uno a menos de `windowMs` del anterior, llama a onStreak y empieza de cero.
 */
export const useClickStreak = (
  count: number,
  windowMs: number,
  onStreak: () => void,
): (() => void) => {
  const streak = useRef({ count: 0, at: 0 })

  return useCallback(() => {
    const now = Date.now()
    const next = now - streak.current.at < windowMs ? streak.current.count + 1 : 1

    if (next >= count) {
      streak.current = { count: 0, at: 0 }
      onStreak()
      return
    }

    streak.current = { count: next, at: now }
  }, [count, windowMs, onStreak])
}
