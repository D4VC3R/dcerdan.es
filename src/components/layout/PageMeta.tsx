import { useLocation } from 'react-router'
import { buildPath, SITE_URL, translatePath } from '@/app/routes'
import { profile } from '@/data/profile'
import { useLocale } from '@/i18n/context'
import { DEFAULT_LOCALE, LOCALES, OG_LOCALES } from '@/i18n/locales'

interface PageMetaProps {
  readonly title: string
  readonly description: string
  /** Evita que la página se indexe, como en el 404. */
  readonly noIndex?: boolean
}

/** Metaetiquetas de la página. React 19 sube <title>, <meta> y <link> al <head>. */
const PageMeta = ({ title, description, noIndex = false }: PageMetaProps) => {
  const locale = useLocale()
  const { pathname } = useLocation()

  const fullTitle = `${title} — ${profile.name}`
  const canonical = `${SITE_URL}${pathname}`

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {noIndex ? <meta name="robots" content="noindex" /> : null}
      <link rel="canonical" href={canonical} />

      {LOCALES.map((option) => (
        <link
          key={option}
          rel="alternate"
          hrefLang={option}
          href={`${SITE_URL}${translatePath(pathname, option)}`}
        />
      ))}
      <link
        rel="alternate"
        hrefLang="x-default"
        href={`${SITE_URL}${buildPath('home', DEFAULT_LOCALE)}`}
      />

      {/* Open Graph va fijo en index.html; aquí solo se repite el idioma. */}
      <meta property="og:locale" content={OG_LOCALES[locale]} />
    </>
  )
}

export default PageMeta
