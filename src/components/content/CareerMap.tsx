import type { ReactNode } from 'react'
import Sprite from '@/components/ui/Sprite'
import type { Milestone, MilestoneStatus } from '@/data/types'
import { useLocale } from '@/i18n/context'
import { useT } from '@/i18n/useT'

interface CareerMapProps {
  readonly milestones: readonly Milestone[]
}

const MARKER_LOOKS: Record<MilestoneStatus, string> = {
  done: 'pixel-bevel bevel-accent bg-accent',
  latest: 'pixel-bevel bevel-accent bg-accent',
  next: 'pixel-edge-warning bg-bg font-pixel text-xs text-warning-text',
}

const MARKER_CENTERS: Record<MilestoneStatus, ReactNode> = {
  done: <span className="block size-2 bg-ink" />,
  latest: <span className="block size-2 bg-warning" />,
  next: '?',
}

const WHEN_COLORS: Record<MilestoneStatus, string> = {
  done: 'text-accent-text',
  latest: 'text-accent-text',
  next: 'text-warning-text',
}

/** Clases del tramo que sale de un hito hacia el siguiente: a rayas si ese tramo aún no se ha hecho. */
const trackOf = (status: MilestoneStatus, isLast: boolean): string => {
  if (isLast) return ''
  return status === 'done' ? 'career-track' : 'career-track career-track-pending'
}

/** Mapa de niveles con la trayectoria: en columna en móvil y en fila desde 1024px. */
const CareerMap = ({ milestones }: CareerMapProps) => {
  const locale = useLocale()
  const t = useT()

  return (
    <ol className="grid career-map lg:grid-cols-6">
      {milestones.map((milestone, index) => {
        const track = trackOf(milestone.status, index === milestones.length - 1)

        return (
          <li
            key={milestone.id}
            className="grid grid-cols-[2rem_minmax(0,1fr)_auto] gap-x-5 lg:flex lg:flex-col lg:items-center lg:text-center"
          >
            <Sprite
              name={milestone.illustration}
              scale={4}
              className="col-start-3 row-start-1 lg:mb-4"
            />

            <div
              aria-hidden="true"
              className={`col-start-1 row-start-1 flex items-start justify-center lg:w-full ${track}`}
            >
              <span
                className={`relative z-10 flex size-8 items-center justify-center pixel-border ${MARKER_LOOKS[milestone.status]}`}
              >
                {MARKER_CENTERS[milestone.status]}
              </span>
            </div>

            <div className="col-start-2 row-start-1 flex flex-col gap-1 lg:mt-5 lg:items-center">
              {milestone.status === 'latest' ? (
                <span className="sr-only">{t('career.latest')}</span>
              ) : null}
              <span className={`font-pixel text-2xs uppercase ${WHEN_COLORS[milestone.status]}`}>
                {milestone.when[locale]}
              </span>
              <strong className="mt-1 font-semibold text-text">{milestone.title[locale]}</strong>
              <span className="text-sm text-text-muted">{milestone.detail[locale]}</span>
            </div>
          </li>
        )
      })}
    </ol>
  )
}

export default CareerMap
