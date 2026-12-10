import { useEffect, useRef } from 'react'
import IconButton from '@/components/ui/IconButton'
import { useAchievements } from '@/features/achievements/context'
import AvatarFace from '@/features/avatar/AvatarFace'
import SpeechBubble from '@/features/avatar/SpeechBubble'
import { useAvatar } from '@/features/avatar/context'
import { CENTERED } from '@/features/avatar/gaze'
import { GAZE_LIMITS } from '@/features/avatar/pixelMap'
import { EGG_CLICKS, EGG_WINDOW_MS } from '@/features/avatar/triggers'
import { useAvatarState } from '@/features/avatar/useAvatarState'
import { useGaze } from '@/features/avatar/useGaze'
import { useSound } from '@/features/sound/context'
import { useClickStreak } from '@/hooks/useClickStreak'
import { useHasFinePointer, usePrefersReducedMotion } from '@/hooks/useMediaQuery'
import { useStoredFlag } from '@/hooks/useStoredFlag'
import { useLocale } from '@/i18n/context'
import { useT } from '@/i18n/useT'

const Avatar = () => {
  const t = useT()
  const locale = useLocale()
  const { active, say, dismiss } = useAvatar()
  const { play } = useSound()
  const { unlocked, unlock } = useAchievements()
  const faceRef = useRef<SVGSVGElement>(null)
  const [isCollapsed, setIsCollapsed] = useStoredFlag('avatar', 'collapsed', 'expanded')

  const animated = !usePrefersReducedMotion()
  const hasFinePointer = useHasFinePointer()

  const { state, surprise } = useAvatarState({ isTalking: active !== null, animated })

  // En móvil el avatar se queda quieto: no hay puntero al que seguir.
  const gaze = useGaze(faceRef, GAZE_LIMITS, animated && hasFinePointer && !isCollapsed)

  // La primera racha entrega el logro; las siguientes tienen su propia respuesta.
  const countClick = useClickStreak(EGG_CLICKS, EGG_WINDOW_MS, () => {
    say('easter-egg', unlocked.has('insistent') ? 'clicks-again' : 'clicks')
    unlock('insistent')
  })

  // Un pitido corto cada vez que se abre un bocadillo nuevo.
  const dialogId = active?.dialog.id
  useEffect(() => {
    if (dialogId) play('bubble')
  }, [dialogId, play])

  const toggle = (): void => {
    setIsCollapsed(!isCollapsed)
  }

  const onFaceClick = (): void => {
    surprise()
    // Tocarlo le hace hablar: en móvil es la única forma, aparte de navegar.
    say('idle')
    countClick()
  }

  if (isCollapsed) {
    return (
      <div className="fixed right-4 bottom-4 z-40">
        <button
          type="button"
          onClick={toggle}
          onMouseEnter={() => {
            play('hover')
          }}
          aria-label={t('avatar.show')}
          title={t('avatar.show')}
          className="flex size-12 pixel-press items-center justify-center bg-raised p-2 pixel-bevel pixel-border"
        >
          <AvatarFace state="idle" gaze={CENTERED} className="h-full w-full" />
        </button>
      </div>
    )
  }

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end">
      {active ? (
        <SpeechBubble text={active.dialog.text[locale]} animated={animated} onDismiss={dismiss} />
      ) : null}

      <div className="flex items-end gap-2">
        <IconButton icon="close" label={t('avatar.hide')} onClick={toggle} />

        {/* 64 y 128px: múltiplos de 32, así cada píxel del mapa ocupa 2 o 4 de pantalla. */}
        <div
          aria-hidden="true"
          onClick={onFaceClick}
          className="w-16 cursor-pointer select-none sm:w-32"
        >
          <AvatarFace svgRef={faceRef} state={state} gaze={gaze} className="w-full" />
        </div>
      </div>
    </div>
  )
}

export default Avatar
