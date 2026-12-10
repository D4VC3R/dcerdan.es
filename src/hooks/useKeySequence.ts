import { useEffect, useEffectEvent } from 'react'

/**
 * Llama a onComplete cada vez que se teclea la secuencia entera, sin distinguir mayúsculas.
 * `sequence` debe ser una constante: si cambia de referencia, se vuelve a suscribir.
 */
export const useKeySequence = (sequence: readonly string[], onComplete: () => void): void => {
  const complete = useEffectEvent(onComplete)

  useEffect(() => {
    const expected = sequence.map((key) => key.toLowerCase())
    let recent: string[] = []

    const onKeyDown = (event: KeyboardEvent): void => {
      recent = [...recent, event.key.toLowerCase()].slice(-expected.length)

      if (recent.length === expected.length && recent.every((key, i) => key === expected[i])) {
        recent = []
        complete()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [sequence])
}
