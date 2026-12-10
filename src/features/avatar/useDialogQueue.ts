import { useCallback, useEffect, useMemo, useState } from 'react'
import { dialogs } from '@/data/dialogs'
import type { DialogTrigger } from '@/data/types'
import type { AvatarApi } from '@/features/avatar/context'
import { createQueue, dismiss, request, tick, type QueueEnv } from '@/features/avatar/dialogQueue'
import type { Locale } from '@/i18n/locales'

/** Cada cuánto se comprueba si toca cerrar un mensaje o soltar uno aleatorio. */
const TICK_MS = 500

const envNow = (locale: Locale): QueueEnv => ({
  dialogs,
  locale,
  now: Date.now(),
  random: Math.random,
})

/** Conecta la cola de diálogos con React: guarda su estado y la hace avanzar con el reloj. */
export const useDialogQueue = (locale: Locale): AvatarApi => {
  const [queue, setQueue] = useState(() => createQueue(envNow(locale)))

  const say = useCallback(
    (trigger: DialogTrigger, targetId?: string) => {
      const env = envNow(locale)
      setQueue((current) => request(current, { trigger, targetId }, env))
    },
    [locale],
  )

  const close = useCallback(() => {
    const env = envNow(locale)
    setQueue((current) => dismiss(current, env))
  }, [locale])

  useEffect(() => {
    const timer = window.setInterval(() => {
      const env = envNow(locale)
      setQueue((current) => tick(current, env))
    }, TICK_MS)

    return () => {
      window.clearInterval(timer)
    }
  }, [locale])

  return useMemo(() => ({ active: queue.active, say, dismiss: close }), [queue.active, say, close])
}
