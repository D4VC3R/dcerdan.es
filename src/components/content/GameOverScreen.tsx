import { buildPath } from '@/app/routes'
import Band from '@/components/layout/Band'
import ActionLink from '@/components/ui/ActionLink'
import ButtonRow from '@/components/ui/ButtonRow'
import PageHeading from '@/components/ui/PageHeading'
import Sprite from '@/components/ui/Sprite'
import AvatarFace from '@/features/avatar/AvatarFace'
import type { Point } from '@/features/avatar/gaze'
import { useLocale } from '@/i18n/context'
import { useT } from '@/i18n/useT'

// Mira arriba a la izquierda, como buscando la página que no está.
const LOST_GAZE: Point = { x: -2, y: -1 }

/** Pantalla del 404: el avatar confundido, "GAME OVER" y dos salidas. */
const GameOverScreen = () => {
  const locale = useLocale()
  const t = useT()

  return (
    <Band tone="bg" dots edge={false} fill>
      <div className="flex flex-col items-center gap-8 text-center">
        <div aria-hidden="true" className="relative">
          <AvatarFace state="confused" gaze={LOST_GAZE} className="size-48" />
          <Sprite name="question" scale={3} className="absolute -top-6 -right-12" />
        </div>

        <p
          aria-hidden="true"
          className="font-pixel text-title text-danger-text pixel-text-shadow pixel-text-shadow-danger sm:text-5xl"
        >
          {t('notFound.gameOver')}
        </p>

        <div className="flex flex-col items-center gap-4">
          <PageHeading>{t('notFound.title')}</PageHeading>
          <p className="max-w-prose text-text-muted">{t('notFound.body')}</p>
        </div>

        <p className="font-pixel text-sm text-text uppercase">{t('notFound.continue')}</p>

        <ButtonRow>
          <ActionLink to={buildPath('home', locale)} variant="primary" icon="arrow-right">
            {t('notFound.back')}
          </ActionLink>
          <ActionLink to={buildPath('projects', locale)} icon="arrow-right">
            {t('notFound.projects')}
          </ActionLink>
        </ButtonRow>
      </div>
    </Band>
  )
}

export default GameOverScreen
