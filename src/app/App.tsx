import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import LocaleLayout from '@/app/LocaleLayout'
import { buildPath, ROUTE_SLUGS } from '@/app/routes'
import ScrollToTop from '@/app/ScrollToTop'
import AchievementsProvider from '@/features/achievements/AchievementsProvider'
import { DEFAULT_LOCALE, LOCALES, preferredLocale } from '@/i18n/locales'
import AboutPage from '@/pages/AboutPage'
import ContactPage from '@/pages/ContactPage'
import HomePage from '@/pages/HomePage'
import NotFoundPage from '@/pages/NotFoundPage'
import ProjectPage from '@/pages/ProjectPage'
import ProjectsPage from '@/pages/ProjectsPage'
import StackPage from '@/pages/StackPage'

const App = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      {/* Por encima de los idiomas: cambiar de idioma monta otro LocaleLayout y los logros siguen. */}
      <AchievementsProvider>
        <Routes>
          <Route
            path="/"
            element={<Navigate to={buildPath('home', preferredLocale())} replace />}
          />

          {LOCALES.map((locale) => (
            <Route key={locale} path={locale} element={<LocaleLayout locale={locale} />}>
              <Route index element={<HomePage />} />
              <Route path={ROUTE_SLUGS.projects[locale]} element={<ProjectsPage />} />
              <Route path={ROUTE_SLUGS.project[locale]} element={<ProjectPage />} />
              <Route path={ROUTE_SLUGS.about[locale]} element={<AboutPage />} />
              <Route path={ROUTE_SLUGS.stack[locale]} element={<StackPage />} />
              <Route path={ROUTE_SLUGS.contact[locale]} element={<ContactPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          ))}

          {/* Direcciones sin prefijo de idioma: 404 con la cabecera en el idioma por defecto. */}
          <Route element={<LocaleLayout locale={DEFAULT_LOCALE} />}>
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </AchievementsProvider>
    </BrowserRouter>
  )
}

export default App
