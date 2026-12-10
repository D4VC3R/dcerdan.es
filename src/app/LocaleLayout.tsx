import Layout from '@/components/layout/Layout'
import AvatarProvider from '@/features/avatar/AvatarProvider'
import SoundProvider from '@/features/sound/SoundProvider'
import LocaleProvider from '@/i18n/LocaleProvider'
import type { Locale } from '@/i18n/locales'

interface LocaleLayoutProps {
  readonly locale: Locale
}

const LocaleLayout = ({ locale }: LocaleLayoutProps) => {
  return (
    <LocaleProvider locale={locale}>
      <SoundProvider>
        <AvatarProvider>
          <Layout />
        </AvatarProvider>
      </SoundProvider>
    </LocaleProvider>
  )
}

export default LocaleLayout
