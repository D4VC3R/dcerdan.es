import { Link } from 'react-router'
import { buildPath } from '@/app/routes'
import MainNav from '@/components/layout/MainNav'
import IconButton from '@/components/ui/IconButton'
import { profile } from '@/data/profile'
import AvatarFace from '@/features/avatar/AvatarFace'
import { CENTERED } from '@/features/avatar/gaze'
import SoundToggle from '@/features/sound/SoundToggle'
import ThemeToggle from '@/features/theme/ThemeToggle'
import { useDisclosure } from '@/hooks/useDisclosure'
import LocaleSwitch from '@/i18n/LocaleSwitch'
import { useLocale } from '@/i18n/context'
import { useT } from '@/i18n/useT'

const NAV_PANEL_ID = 'menu-principal'

// El orden del DOM es el del tabulador en los dos tamaños: marca, menú y panel.
const Header = () => {
  const locale = useLocale()
  const t = useT()
  const { isOpen, toggle, triggerRef } = useDisclosure()

  return (
    <header className="sticky top-0 z-30 border-b-4 border-border bg-surface">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 px-4 lg:flex-nowrap">
        <Link
          to={buildPath('home', locale)}
          className="flex h-16 min-w-0 grow items-center gap-3 lg:h-18 lg:grow-0"
        >
          <AvatarFace state="idle" gaze={CENTERED} className="size-8 shrink-0" />
          <span className="flex min-w-0 flex-col gap-1">
            <span className="font-pixel text-2xs wrap-break-word text-text sm:text-xs">
              {profile.name}
            </span>
            <span className="text-sm text-text-muted">{profile.headline[locale]}</span>
          </span>
        </Link>

        <IconButton
          ref={triggerRef}
          icon={isOpen ? 'close' : 'menu'}
          label={isOpen ? t('nav.close') : t('nav.open')}
          aria-expanded={isOpen}
          aria-controls={NAV_PANEL_ID}
          onClick={toggle}
          className="lg:hidden"
        />

        <div
          id={NAV_PANEL_ID}
          className={`${isOpen ? 'flex' : 'hidden'} w-full flex-col gap-5 pb-5 lg:flex lg:w-auto lg:grow lg:flex-row lg:items-center lg:justify-between lg:pb-0`}
        >
          <MainNav />
          <div className="flex items-center gap-3">
            <LocaleSwitch />
            <SoundToggle />
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
