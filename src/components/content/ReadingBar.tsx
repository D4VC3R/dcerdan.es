import { useEffect } from 'react'
import Band from '@/components/layout/Band'
import SegmentBar from '@/components/ui/SegmentBar'
import { useAchievements } from '@/features/achievements/context'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { useReadingProgress } from '@/hooks/useReadingProgress'
import { useLocale } from '@/i18n/context'
import { useT } from '@/i18n/useT'

/** A partir de aquí el caso cuenta como leído entero. */
const READ_THRESHOLD = 0.98

interface ReadingBarProps {
  /** Id del elemento cuya lectura mide. */
  readonly targetId: string
}

/** Barra de experiencia pegada bajo la cabecera, que se llena al leer el caso de estudio. */
const ReadingBar = ({ targetId }: ReadingBarProps) => {
  const locale = useLocale()
  const t = useT()
  const progress = useReadingProgress(targetId)
  const { unlock } = useAchievements()
  // En móvil, la mitad de bloques para que cada uno siga siendo visible.
  const wide = useMediaQuery('(width >= 40rem)')

  useEffect(() => {
    if (progress >= READ_THRESHOLD) unlock('reader')
  }, [progress, unlock])

  const percent = new Intl.NumberFormat(locale, { style: 'percent' }).format(progress)

  return (
    <div className="sticky top-(--header-height) z-20 border-b-4 border-border-muted bg-surface">
      <Band tone="surface" edge={false} spacing="none">
        <div className="flex h-10 items-center gap-4">
          <span aria-hidden="true" className="font-pixel text-2xs text-accent-text">
            {t('project.xp')}
          </span>
          <SegmentBar value={progress} label={t('project.progress')} segments={wide ? 40 : 20} />
          <span
            aria-hidden="true"
            className="w-14 shrink-0 text-right font-pixel text-2xs text-text-muted"
          >
            {percent}
          </span>
        </div>
      </Band>
    </div>
  )
}

export default ReadingBar
