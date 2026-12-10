import { useEffect, useState } from 'react'

const MS_PER_CHARACTER = 22

/** Muestra el texto carácter a carácter; con `enabled` en falso, entero de golpe. */
export const useTypewriter = (text: string, enabled: boolean): string => {
  const [visibleCount, setVisibleCount] = useState(0)
  const [source, setSource] = useState(text)

  // Al cambiar de mensaje, vuelve a empezar.
  if (text !== source) {
    setSource(text)
    setVisibleCount(0)
  }

  useEffect(() => {
    if (!enabled || visibleCount >= text.length) return

    const timer = window.setTimeout(() => {
      setVisibleCount((count) => count + 1)
    }, MS_PER_CHARACTER)

    return () => {
      window.clearTimeout(timer)
    }
  }, [enabled, visibleCount, text.length])

  return enabled ? text.slice(0, visibleCount) : text
}
