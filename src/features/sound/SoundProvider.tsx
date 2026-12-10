import { useCallback, useEffect, useMemo, useRef, type ReactNode } from 'react'
import { SoundContext, type SoundApi } from '@/features/sound/context'
import { playRecipe } from '@/features/sound/engine'
import type { SoundName } from '@/features/sound/recipes'
import { useStoredFlag } from '@/hooks/useStoredFlag'

interface SoundProviderProps {
  readonly children: ReactNode
}

const SoundProvider = ({ children }: SoundProviderProps) => {
  const [enabled, setEnabled] = useStoredFlag('sound', 'on', 'off')
  const contextRef = useRef<AudioContext | null>(null)

  // El AudioContext se crea con el primer sonido: el navegador exige un gesto antes.
  const playNow = useCallback((name: SoundName) => {
    contextRef.current ??= new AudioContext()
    playRecipe(contextRef.current, name)
  }, [])

  const play = useCallback(
    (name: SoundName) => {
      if (enabled) playNow(name)
    },
    [enabled, playNow],
  )

  const toggle = useCallback(() => {
    const next = !enabled
    setEnabled(next)
    if (next) playNow('toggle')
  }, [enabled, setEnabled, playNow])

  useEffect(() => {
    return () => {
      void contextRef.current?.close()
    }
  }, [])

  const value = useMemo<SoundApi>(() => ({ enabled, toggle, play }), [enabled, toggle, play])

  return <SoundContext value={value}>{children}</SoundContext>
}

export default SoundProvider
