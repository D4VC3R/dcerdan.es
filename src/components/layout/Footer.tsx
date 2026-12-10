import Band from '@/components/layout/Band'
import TextLink from '@/components/ui/TextLink'
import { profile } from '@/data/profile'
import AchievementsCounter from '@/features/achievements/AchievementsCounter'
import { useLocale } from '@/i18n/context'
import { useT } from '@/i18n/useT'

const Footer = () => {
  const locale = useLocale()
  const t = useT()

  return (
    <footer>
      {/* El horizonte lo genera scripts/generate-images.ts; se recorta centrado en el castillo. */}
      <Band tone="night" width="full" spacing="none">
        <img
          src="/art/skyline.png"
          alt=""
          width={480}
          height={40}
          loading="lazy"
          decoding="async"
          data-pixel-art
          className="block h-40 w-full object-cover object-[30%_100%]"
        />
      </Band>

      <Band tone="surface" edge={false} spacing="compact">
        <div className="grid gap-6 text-sm text-text-muted sm:grid-cols-[1fr_1.4fr_auto] sm:gap-8">
          {/* El contador va a la izquierda: abajo a la derecha lo taparía el avatar. */}
          <div className="flex flex-col gap-2">
            <span className="font-pixel text-xs text-text">{profile.name}</span>
            <span>{profile.location[locale]}</span>
            <div className="mt-2">
              <AchievementsCounter />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <p className="max-w-prose">{t('footer.madeWith')}</p>
            {profile.siteRepoUrl ? (
              <TextLink to={profile.siteRepoUrl} external>
                {t('footer.code')}
              </TextLink>
            ) : null}
          </div>

          <span className="sm:text-right">{new Date().getFullYear()}</span>
        </div>
      </Band>
    </footer>
  )
}

export default Footer
