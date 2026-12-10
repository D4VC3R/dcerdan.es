import { createContext, useContext } from 'react'
import type { AchievementId } from '@/data/types'

export interface AchievementsApi {
  readonly unlocked: ReadonlySet<AchievementId>
  readonly unlock: (id: AchievementId) => void
  /** El logro cuyo aviso está en pantalla. */
  readonly toast: AchievementId | null
  readonly dismissToast: () => void
}

export const AchievementsContext = createContext<AchievementsApi | null>(null)

export const useAchievements = (): AchievementsApi => {
  const achievements = useContext(AchievementsContext)
  if (!achievements) {
    throw new Error('Falta AchievementsProvider por encima de este componente')
  }
  return achievements
}
