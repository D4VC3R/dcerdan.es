import { Link, useLocation } from 'react-router'
import { translatePath } from '@/app/routes'
import { useAchievements } from '@/features/achievements/context'
import { useSound } from '@/features/sound/context'
import { useLocale } from '@/i18n/context'
import { LOCALES } from '@/i18n/locales'
import { useT } from '@/i18n/useT'

/** Cada idioma enlaza a la misma página traducida, no al inicio. */
const LocaleSwitch = () => {
  const locale = useLocale()
  const t = useT()
  const { pathname } = useLocation()
  const { play } = useSound()
  const { unlock } = useAchievements()

  return (
    <div role="group" aria-label={t('locale.label')} className="flex shrink-0">
      {LOCALES.map((option) => {
        const isActive = option === locale

        return (
          <Link
            key={option}
            to={translatePath(pathname, option)}
            hrefLang={option}
            lang={option}
            aria-current={isActive ? 'true' : undefined}
            aria-label={t(`locale.${option}`)}
            onMouseEnter={() => {
              play('hover')
            }}
            onClick={() => {
              if (!isActive) unlock('polyglot')
            }}
            // El activo se marca con fondo y negrita, no solo con el color.
            className={
              isActive
                ? 'flex size-10 items-center justify-center bg-accent font-pixel text-xs font-bold text-on-accent'
                : 'flex size-10 items-center justify-center font-pixel text-xs text-text-muted hover:text-accent-text'
            }
          >
            {t(`locale.${option}.short`)}
          </Link>
        )
      })}
    </div>
  )
}

export default LocaleSwitch
