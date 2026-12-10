import { buildPath } from '@/app/routes'
import QuickFacts from '@/components/content/QuickFacts'
import Band from '@/components/layout/Band'
import ActionLink from '@/components/ui/ActionLink'
import ButtonRow from '@/components/ui/ButtonRow'
import PageHeading from '@/components/ui/PageHeading'
import type { Profile, Project, StackItem } from '@/data/types'
import { useLocale } from '@/i18n/context'
import { useT } from '@/i18n/useT'

interface HomeHeroProps {
  readonly profile: Profile
  readonly featured: Project
  readonly solidStack: readonly StackItem[]
}

/** Portada del inicio: nombre, presentación y botones a la izquierda, y el monitor con la ficha rápida. */
const HomeHero = ({ profile, featured, solidStack }: HomeHeroProps) => {
  const locale = useLocale()
  const t = useT()

  return (
    <Band tone="bg" dots edge={false}>
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_27rem]">
        <div className="flex flex-col gap-4 sm:gap-6">
          <p className="font-pixel text-2xs text-accent-text uppercase sm:text-xs">
            {t('hero.greeting')}
          </p>
          <PageHeading size="hero">{profile.name}</PageHeading>
          <p className="font-pixel text-xs leading-relaxed text-accent-text uppercase sm:text-base">
            {profile.headline[locale]}
          </p>
          <div className="flex flex-col gap-3">
            <p className="max-w-prose text-lg text-text">{profile.pitch[locale]}</p>
            <p className="max-w-prose text-text-muted">{profile.availability[locale]}</p>
          </div>
          <ButtonRow>
            <ActionLink
              to={buildPath('project', locale, { slug: featured.slug })}
              variant="primary"
              icon="arrow-right"
            >
              {t('hero.seeProject', { name: featured.name })}
            </ActionLink>
            <ActionLink to={buildPath('contact', locale)} icon="mail">
              {t('nav.contact')}
            </ActionLink>
          </ButtonRow>
        </div>

        <div className="w-full max-w-md justify-self-center lg:max-w-none">
          <QuickFacts profile={profile} solidStack={solidStack} />
        </div>
      </div>
    </Band>
  )
}

export default HomeHero
