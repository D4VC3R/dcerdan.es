import { isLocale, type Locale } from '@/i18n/locales'

export const SITE_URL = 'https://dcerdan.es'

export const ROUTE_KEYS = ['home', 'projects', 'project', 'about', 'stack', 'contact'] as const

export type RouteKey = (typeof ROUTE_KEYS)[number]

export const ROUTE_SLUGS = {
  home: { es: '', en: '' },
  projects: { es: 'proyectos', en: 'projects' },
  project: { es: 'proyectos/:slug', en: 'projects/:slug' },
  about: { es: 'sobre-mi', en: 'about' },
  stack: { es: 'stack', en: 'stack' },
  contact: { es: 'contacto', en: 'contact' },
} as const satisfies Record<RouteKey, Record<Locale, string>>

export type RouteParams = Readonly<Record<string, string>>

export interface RouteMatch {
  readonly key: RouteKey
  readonly locale: Locale
  readonly params: RouteParams
}

const segmentsOf = (path: string): readonly string[] => path.split('/').filter(Boolean)

/** buildPath('project', 'es', { slug: 'kudos' }) da '/es/proyectos/kudos'. */
export const buildPath = (key: RouteKey, locale: Locale, params: RouteParams = {}): string => {
  const filled = segmentsOf(ROUTE_SLUGS[key][locale])
    .map((segment) => {
      if (!segment.startsWith(':')) return segment
      const name = segment.slice(1)
      const value = params[name]
      if (!value) {
        throw new Error(`Falta el parámetro "${name}" para construir la ruta "${key}"`)
      }
      return value
    })
    .join('/')

  return filled ? `/${locale}/${filled}` : `/${locale}`
}

/** Operación inversa: de una dirección concreta a la ruta y sus parámetros. */
export const matchPath = (pathname: string): RouteMatch | null => {
  const [maybeLocale, ...rest] = segmentsOf(pathname)
  if (!isLocale(maybeLocale)) return null

  for (const key of ROUTE_KEYS) {
    const pattern = segmentsOf(ROUTE_SLUGS[key][maybeLocale])
    if (pattern.length !== rest.length) continue

    const params: Record<string, string> = {}
    const matches = pattern.every((expected, index) => {
      const actual = rest[index]
      if (actual === undefined) return false
      if (!expected.startsWith(':')) return expected === actual
      params[expected.slice(1)] = actual
      return true
    })

    if (matches) return { key, locale: maybeLocale, params }
  }

  return null
}

/** La misma página en otro idioma; si la ruta no se reconoce, el inicio de ese idioma. */
export const translatePath = (pathname: string, target: Locale): string => {
  const match = matchPath(pathname)
  return match ? buildPath(match.key, target, match.params) : buildPath('home', target)
}
