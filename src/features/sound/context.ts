import { createContext, useContext } from 'react'
import type { SoundName } from '@/features/sound/recipes'

export interface SoundApi {
  readonly enabled: boolean
  readonly toggle: () => void
  readonly play: (name: SoundName) => void
}

export const SoundContext = createContext<SoundApi | null>(null)

export const useSound = (): SoundApi => {
  const sound = useContext(SoundContext)
  if (!sound) {
    throw new Error('Falta SoundProvider por encima de este componente')
  }
  return sound
}
