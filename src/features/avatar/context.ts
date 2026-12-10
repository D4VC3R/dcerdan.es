import { createContext, useContext } from 'react'
import type { DialogTrigger } from '@/data/types'
import type { ActiveDialog } from '@/features/avatar/dialogQueue'

export interface AvatarApi {
  readonly active: ActiveDialog | null
  readonly say: (trigger: DialogTrigger, targetId?: string) => void
  readonly dismiss: () => void
}

export const AvatarContext = createContext<AvatarApi | null>(null)

export const useAvatar = (): AvatarApi => {
  const avatar = useContext(AvatarContext)
  if (!avatar) {
    throw new Error('Falta AvatarProvider por encima de este componente')
  }
  return avatar
}
