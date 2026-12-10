import ActionLink from '@/components/ui/ActionLink'
import ButtonRow from '@/components/ui/ButtonRow'
import type { Profile } from '@/data/types'
import { useAchievements } from '@/features/achievements/context'
import { useT } from '@/i18n/useT'

type Tone = 'default' | 'warning'

interface ContactLinksProps {
  readonly profile: Profile
  /** Fondo sobre el que van los botones. */
  readonly tone?: Tone
}

/** El correo como botón principal, si lo hay, y después cada perfil externo. */
const ContactLinks = ({ profile, tone = 'default' }: ContactLinksProps) => {
  const t = useT()
  const { unlock } = useAchievements()

  const greet = (): void => {
    unlock('contact')
  }

  return (
    <ButtonRow>
      {profile.email ? (
        <ActionLink
          to={`mailto:${profile.email}`}
          variant="primary"
          tone={tone}
          icon="mail"
          onClick={greet}
        >
          {t('contact.write')}
        </ActionLink>
      ) : null}

      {profile.links.map((link) => (
        <ActionLink
          key={link.id}
          to={link.url}
          external={link.external}
          tone={tone}
          icon={link.external ? 'external' : 'arrow-right'}
          onClick={greet}
        >
          {link.label}
        </ActionLink>
      ))}
    </ButtonRow>
  )
}

export default ContactLinks
