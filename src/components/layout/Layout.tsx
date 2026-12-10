import { Outlet } from 'react-router'
import Footer from '@/components/layout/Footer'
import Header from '@/components/layout/Header'
import SkipLink from '@/components/layout/SkipLink'
import AchievementToast from '@/features/achievements/AchievementToast'
import Avatar from '@/features/avatar/Avatar'

const MAIN_CONTENT_ID = 'contenido'

const Layout = () => {
  return (
    <div className="flex min-h-dvh flex-col">
      <SkipLink targetId={MAIN_CONTENT_ID} />
      <Header />
      {/* tabIndex -1 deja que el enlace de salto mueva el foco a <main>. En una página corta,
          la última franja se estira hasta el pie para que no quede un hueco de otro color. */}
      <main id={MAIN_CONTENT_ID} tabIndex={-1} className="flex grow flex-col [&>:last-child]:grow">
        <Outlet />
      </main>
      <Footer />
      <Avatar />
      <AchievementToast />
    </div>
  )
}

export default Layout
