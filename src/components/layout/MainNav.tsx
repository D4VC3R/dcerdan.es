import { NavLink } from 'react-router'
import { buildPath, type RouteKey } from '@/app/routes'
import { useSound } from '@/features/sound/context'
import { useLocale } from '@/i18n/context'
import { useT } from '@/i18n/useT'

const NAV_ROUTES = [
  'home',
  'projects',
  'about',
  'stack',
  'contact',
] as const satisfies readonly RouteKey[]

const linkClasses = (isActive: boolean): string =>
  isActive
    ? 'inline-block border-b-4 border-accent pb-1 font-medium text-text'
    : 'inline-block border-b-4 border-transparent pb-1 text-text-muted hover:text-accent-text'

const MainNav = () => {
  const locale = useLocale()
  const t = useT()
  const { play } = useSound()

  return (
    <nav aria-label={t('nav.label')}>
      <ul className="flex flex-col gap-y-3 lg:flex-row lg:gap-x-7">
        {NAV_ROUTES.map((route) => (
          <li key={route}>
            <NavLink
              to={buildPath(route, locale)}
              end={route === 'home'}
              onMouseEnter={() => {
                play('hover')
              }}
              className={({ isActive }) => linkClasses(isActive)}
            >
              {t(`nav.${route}`)}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default MainNav
