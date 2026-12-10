import { useCallback, useEffect, useState } from 'react'

/** confused no sale nunca de pickState: es para dibujos fijos, como la pantalla del 404. */
export type AvatarState =
  'idle' | 'greeting' | 'blink' | 'talking' | 'surprised' | 'sleeping' | 'confused'

const GREETING_MS = 2600
const SURPRISE_MS = 900
const BLINK_MS = 140
const BLINK_MIN_MS = 3000
const BLINK_MAX_MS = 6000
const SLEEP_AFTER_MS = 60000

const nextBlinkDelay = (): number => BLINK_MIN_MS + Math.random() * (BLINK_MAX_MS - BLINK_MIN_MS)

/** Eventos que cuentan como "sigue habiendo alguien delante". */
const ACTIVITY_EVENTS = ['pointermove', 'pointerdown', 'keydown', 'scroll'] as const

interface StateFlags {
  readonly isSurprised: boolean
  readonly isTalking: boolean
  readonly isAsleep: boolean
  readonly isBlinking: boolean
  readonly isGreeting: boolean
}

// El orden importa: un clic manda sobre todo lo demás, y hablar despierta.
const pickState = (flags: StateFlags): AvatarState => {
  if (flags.isSurprised) return 'surprised'
  if (flags.isTalking) return 'talking'
  if (flags.isAsleep) return 'sleeping'
  if (flags.isBlinking) return 'blink'
  if (flags.isGreeting) return 'greeting'
  return 'idle'
}

interface UseAvatarStateOptions {
  /** Hay un bocadillo escribiéndose. */
  readonly isTalking: boolean
  /** Falso con prefers-reduced-motion: ni saludo, ni parpadeo, ni dormirse. */
  readonly animated: boolean
}

interface AvatarStateApi {
  readonly state: AvatarState
  readonly surprise: () => void
}

export const useAvatarState = ({ isTalking, animated }: UseAvatarStateOptions): AvatarStateApi => {
  const [isGreeting, setIsGreeting] = useState(animated)
  const [isBlinking, setIsBlinking] = useState(false)
  const [isSurprised, setIsSurprised] = useState(false)
  const [isAsleep, setIsAsleep] = useState(false)

  useEffect(() => {
    if (!isGreeting) return
    const timer = window.setTimeout(() => {
      setIsGreeting(false)
    }, GREETING_MS)
    return () => {
      window.clearTimeout(timer)
    }
  }, [isGreeting])

  useEffect(() => {
    if (!isSurprised) return
    const timer = window.setTimeout(() => {
      setIsSurprised(false)
    }, SURPRISE_MS)
    return () => {
      window.clearTimeout(timer)
    }
  }, [isSurprised])

  // Parpadeo. Solo hay un temporizador pendiente en cada momento: o el de
  // esperar al siguiente parpadeo, o el de mantener el ojo cerrado.
  useEffect(() => {
    if (!animated || isAsleep) return

    let timer = 0

    const blink = (): void => {
      setIsBlinking(true)
      timer = window.setTimeout(() => {
        setIsBlinking(false)
        timer = window.setTimeout(blink, nextBlinkDelay())
      }, BLINK_MS)
    }

    timer = window.setTimeout(blink, nextBlinkDelay())
    return () => {
      window.clearTimeout(timer)
      setIsBlinking(false)
    }
  }, [animated, isAsleep])

  // Se duerme tras un minuto sin señales de vida y se despierta con la primera.
  useEffect(() => {
    if (!animated) return

    let timer = 0

    const armSleep = (): void => {
      window.clearTimeout(timer)
      timer = window.setTimeout(() => {
        setIsAsleep(true)
      }, SLEEP_AFTER_MS)
    }

    const onActivity = (): void => {
      setIsAsleep(false)
      armSleep()
    }

    armSleep()
    for (const event of ACTIVITY_EVENTS) {
      window.addEventListener(event, onActivity, { passive: true })
    }

    return () => {
      window.clearTimeout(timer)
      for (const event of ACTIVITY_EVENTS) {
        window.removeEventListener(event, onActivity)
      }
    }
  }, [animated])

  const surprise = useCallback(() => {
    setIsSurprised(true)
  }, [])

  const state = pickState({ isSurprised, isTalking, isAsleep, isBlinking, isGreeting })

  return { state, surprise }
}
