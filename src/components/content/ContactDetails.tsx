import ContactLinks from '@/components/content/ContactLinks'
import CvLink from '@/components/content/CvLink'
import type { Profile } from '@/data/types'
import { useLocale } from '@/i18n/context'
import { useT } from '@/i18n/useT'

interface ContactDetailsProps {
  readonly profile: Profile
}

/** Cuerpo de la página de contacto: botones, CV y disponibilidad. */
const ContactDetails = ({ profile }: ContactDetailsProps) => {
  const locale = useLocale()
  const t = useT()

  return (
    <div className="flex flex-col gap-8">
      <ContactLinks profile={profile} />

      {profile.email ? null : (
        <p className="text-sm text-text-muted">{t('contact.emailPending')}</p>
      )}

      <CvLink cv={profile.cv} />

      <p className="max-w-prose text-text-muted">{profile.availability[locale]}</p>
    </div>
  )
}

export default ContactDetails
