import { useCallback, useEffect, useMemo, useReducer, useState, type ReactNode } from 'react'
import { useLocation } from 'react-router'
import { matchPath } from '@/app/routes'
import { achievements } from '@/data/achievements'
import type { AchievementId } from '@/data/types'
import {
  achievementsReducer,
  parseUnlocked,
  serializeUnlocked,
  type AchievementsState,
} from '@/features/achievements/achievements'
import { AchievementsContext, type AchievementsApi } from '@/features/achievements/context'
import { readStorage, writeStorage } from '@/lib/storage'

interface AchievementsProviderProps {
  readonly children: ReactNode
}

const KNOWN = achievements.map((achievement) => achievement.id)
const TOAST_MS = 5000

const initialState = (): AchievementsState => ({
  unlocked: parseUnlocked(readStorage('achievements'), KNOWN),
  queue: [],
  visited: new Set(),
})

/** Guarda los logros conseguidos y la cola de avisos. Va por encima de los idiomas. */
const AchievementsProvider = ({ children }: AchievementsProviderProps) => {
  const [state, dispatch] = useReducer(achievementsReducer, undefined, initialState)
  const { pathname } = useLocation()
  const [lastPath, setLastPath] = useState<string | null>(null)

  // Cada sección visitada cuenta para "Turista".
  if (pathname !== lastPath) {
    setLastPath(pathname)
    const route = matchPath(pathname)?.key
    if (route) dispatch({ type: 'visit', route })
  }

  useEffect(() => {
    if (state.unlocked.size > 0) writeStorage('achievements', serializeUnlocked(state.unlocked))
  }, [state.unlocked])

  const toast = state.queue[0] ?? null

  // Cada aviso se cierra solo pasado un rato.
  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => {
      dispatch({ type: 'dismiss' })
    }, TOAST_MS)
    return () => {
      window.clearTimeout(timer)
    }
  }, [toast])

  const unlock = useCallback((id: AchievementId) => {
    dispatch({ type: 'unlock', id })
  }, [])

  const dismissToast = useCallback(() => {
    dispatch({ type: 'dismiss' })
  }, [])

  const value = useMemo<AchievementsApi>(
    () => ({ unlocked: state.unlocked, unlock, toast, dismissToast }),
    [state.unlocked, unlock, toast, dismissToast],
  )

  return <AchievementsContext value={value}>{children}</AchievementsContext>
}

export default AchievementsProvider
