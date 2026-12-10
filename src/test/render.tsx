import { render, type RenderResult } from '@testing-library/react'
import type { ReactNode } from 'react'
import { MemoryRouter } from 'react-router'
import AchievementsProvider from '@/features/achievements/AchievementsProvider'
import AvatarProvider from '@/features/avatar/AvatarProvider'
import SoundProvider from '@/features/sound/SoundProvider'
import LocaleProvider from '@/i18n/LocaleProvider'
import { DEFAULT_LOCALE, type Locale } from '@/i18n/locales'

interface RenderOptions {
  readonly locale?: Locale
  readonly route?: string
}

/** Renderiza con los mismos proveedores que la web, dentro de un enrutador en memoria. */
export const renderWithProviders = (
  ui: ReactNode,
  { locale = DEFAULT_LOCALE, route = `/${DEFAULT_LOCALE}` }: RenderOptions = {},
): RenderResult =>
  render(
    <MemoryRouter initialEntries={[route]}>
      <AchievementsProvider>
        <LocaleProvider locale={locale}>
          <SoundProvider>
            <AvatarProvider>{ui}</AvatarProvider>
          </SoundProvider>
        </LocaleProvider>
      </AchievementsProvider>
    </MemoryRouter>,
  )
