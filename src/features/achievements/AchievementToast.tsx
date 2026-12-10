import { useEffect } from 'react'
import IconButton from '@/components/ui/IconButton'
import Sprite from '@/components/ui/Sprite'
import { achievements } from '@/data/achievements'
import { useAchievements } from '@/features/achievements/context'
import { useSound } from '@/features/sound/context'
import { useLocale } from '@/i18n/context'
import { useT } from '@/i18n/useT'

/** Aviso de logro, abajo: a todo el ancho y sobre el avatar en móvil, y a la izquierda desde 640px. */
const AchievementToast = () => {
  const locale = useLocale()
  const t = useT()
  const { toast, dismissToast } = useAchievements()
  const { play } = useSound()

  useEffect(() => {
    if (toast) play('achievement')
  }, [toast, play])

  const achievement = achievements.find((item) => item.id === toast)

  // La región de estado existe siempre, para que el lector de pantalla anuncie lo que entra en ella.
  return (
    <div role="status" className="fixed inset-x-4 bottom-4 z-50 sm:right-auto sm:w-96">
      {achievement ? (
        <div className="toast-in flex items-center gap-4 bg-surface py-4 pr-3 pl-4 pixel-border pixel-shadow pixel-drop-ink pixel-edge-warning">
          <Sprite name="trophy" scale={3} className="shrink-0" />
          <div className="flex min-w-0 grow flex-col gap-1">
            <p className="font-pixel text-2xs text-warning-text uppercase">
              {t('achievements.unlocked')}
            </p>
            <p className="font-semibold text-text">{achievement.title[locale]}</p>
            <p className="text-sm text-text-muted">{achievement.hint[locale]}</p>
          </div>
          <IconButton icon="close" label={t('achievements.close')} onClick={dismissToast} />
        </div>
      ) : null}
    </div>
  )
}

export default AchievementToast
