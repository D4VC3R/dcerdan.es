import BulletList from '@/components/ui/BulletList'
import CardHeading from '@/components/ui/CardHeading'
import PixelPanel from '@/components/ui/PixelPanel'
import Sprite from '@/components/ui/Sprite'
import TagList from '@/components/ui/TagList'
import type { ExperienceItem } from '@/data/types'
import { useLocale } from '@/i18n/context'
import { usePeriod } from '@/i18n/usePeriod'
import { useT } from '@/i18n/useT'

interface ExperienceCardProps {
  readonly job: ExperienceItem
}

/** Un empleo con el periodo en la pestaña y su ilustración a la derecha desde 640px. */
const ExperienceCard = ({ job }: ExperienceCardProps) => {
  const locale = useLocale()
  const t = useT()
  const period = usePeriod()

  const headingId = `empleo-${job.id}`

  return (
    <PixelPanel
      as="article"
      labelledBy={headingId}
      tab={period.months(job.from, job.to)}
      className="grid items-center gap-10 sm:grid-cols-[minmax(0,1fr)_auto]"
    >
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <CardHeading id={headingId}>{job.role[locale]}</CardHeading>
          <p className="font-semibold text-text">{job.company}</p>
        </div>

        <p className="max-w-prose text-text">{job.summary[locale]}</p>

        <BulletList items={job.highlights[locale]} />

        <div>
          <h4 className="sr-only">{t('about.stackUsed')}</h4>
          <TagList items={job.stack} />
        </div>
      </div>

      <Sprite name={job.illustration} scale={8} className="hidden sm:block" />
    </PixelPanel>
  )
}

export default ExperienceCard
