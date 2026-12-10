import { useId } from 'react'
import ContactLinks from '@/components/content/ContactLinks'
import Band from '@/components/layout/Band'
import SectionHeading from '@/components/ui/SectionHeading'
import Sprite from '@/components/ui/Sprite'
import type { Profile } from '@/data/types'
import { useT } from '@/i18n/useT'

interface ContactBandProps {
  readonly profile: Profile
}

/** Franja amarilla que cierra el inicio con la invitación a escribir. */
const ContactBand = ({ profile }: ContactBandProps) => {
  const t = useT()
  const headingId = useId()

  return (
    <Band tone="warning" labelledBy={headingId}>
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_auto]">
        <div className="flex flex-col gap-6">
          {/* El sobre va encima del título en móvil y a la derecha desde 1024px. */}
          <Sprite name="envelope" scale={4} className="lg:hidden" />
          <SectionHeading id={headingId} tone="warning">
            {t('home.talk')}
          </SectionHeading>
          <p className="max-w-prose text-lg text-on-warning">{t('home.talkBody')}</p>
          <ContactLinks profile={profile} tone="warning" />
        </div>
        <Sprite name="envelope" scale={10} className="hidden lg:block" />
      </div>
    </Band>
  )
}

export default ContactBand
