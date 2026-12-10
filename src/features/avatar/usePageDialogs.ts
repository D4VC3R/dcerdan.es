import { useEffect, useState } from 'react'
import { useLocation } from 'react-router'
import type { AvatarApi } from '@/features/avatar/context'
import { dialogForPath, PATIENCE_MS } from '@/features/avatar/triggers'

/** Saluda al entrar, comenta cada página nueva y se queja si llevas mucho rato en una. */
export const usePageDialogs = (say: AvatarApi['say']): void => {
  const { pathname } = useLocation()
  const [announcedPath, setAnnouncedPath] = useState<string | null>(null)

  if (pathname !== announcedPath) {
    setAnnouncedPath(pathname)

    const pending =
      announcedPath === null ? { trigger: 'welcome' as const } : dialogForPath(pathname)
    if (pending) say(pending.trigger, pending.targetId)
  }

  useEffect(() => {
    const timer = window.setTimeout(() => {
      say('easter-egg', 'patience')
    }, PATIENCE_MS)

    return () => {
      window.clearTimeout(timer)
    }
  }, [pathname, say])
}
