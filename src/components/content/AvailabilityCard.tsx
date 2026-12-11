import { useId } from 'react'
import CvLink from '@/components/content/CvLink'
import PixelPanel from '@/components/ui/PixelPanel'
import type { Profile } from '@/data/types'
import { useLocale } from '@/i18n/context'
import { useT } from '@/i18n/useT'

interface AvailabilityCardProps {
  readonly profile: Profile
}

/** Panel lateral de la presentación: dónde y cómo busco trabajo, y el CV. Como la ficha técnica. */
const AvailabilityCard = ({ profile }: AvailabilityCardProps) => {
  const locale = useLocale()
  const t = useT()
  const headingId = useId()

  return (
    <PixelPanel
      as="aside"
      labelledBy={headingId}
      tab={<h3 id={headingId}>{t('about.availability')}</h3>}
      className="flex flex-col gap-6"
    >
      <p className="text-text">{profile.availability[locale]}</p>
      <CvLink cv={profile.cv} />
    </PixelPanel>
  )
}

export default AvailabilityCard
