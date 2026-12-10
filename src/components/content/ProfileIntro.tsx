import type { Profile } from '@/data/types'
import { useLocale } from '@/i18n/context'

interface ProfileIntroProps {
  readonly profile: Profile
}

const ProfileIntro = ({ profile }: ProfileIntroProps) => {
  const locale = useLocale()

  return (
    <>
      {profile.intro[locale].map((paragraph) => (
        <p key={paragraph} className="max-w-prose text-text">
          {paragraph}
        </p>
      ))}

      <p className="max-w-prose text-text-muted">{profile.availability[locale]}</p>
    </>
  )
}

export default ProfileIntro
