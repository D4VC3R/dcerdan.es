import { describe, expect, it } from 'vitest'
import { buildPath, matchPath, ROUTE_KEYS, ROUTE_SLUGS, translatePath } from '@/app/routes'
import { LOCALES } from '@/i18n/locales'

describe('buildPath', () => {
  it('antepone el idioma a la dirección', () => {
    expect(buildPath('projects', 'es')).toBe('/es/proyectos')
    expect(buildPath('projects', 'en')).toBe('/en/projects')
  })

  it('el inicio de cada idioma es la raíz de su prefijo', () => {
    expect(buildPath('home', 'es')).toBe('/es')
    expect(buildPath('home', 'en')).toBe('/en')
  })

  it('sustituye los parámetros de la ruta', () => {
    expect(buildPath('project', 'es', { slug: 'kudos' })).toBe('/es/proyectos/kudos')
    expect(buildPath('project', 'en', { slug: 'kudos' })).toBe('/en/projects/kudos')
  })

  it('avisa si falta un parámetro en vez de construir una dirección rota', () => {
    expect(() => buildPath('project', 'es')).toThrow(/Falta el parámetro "slug"/)
  })
})

describe('matchPath', () => {
  it('reconoce la ruta y el idioma', () => {
    expect(matchPath('/en/about')).toEqual({ key: 'about', locale: 'en', params: {} })
  })

  it('extrae los parámetros', () => {
    expect(matchPath('/es/proyectos/kudos')).toEqual({
      key: 'project',
      locale: 'es',
      params: { slug: 'kudos' },
    })
  })

  it('distingue el listado de la ficha aunque compartan prefijo', () => {
    expect(matchPath('/es/proyectos')?.key).toBe('projects')
    expect(matchPath('/es/proyectos/kudos')?.key).toBe('project')
  })

  it('no reconoce direcciones sin idioma o con uno que no existe', () => {
    expect(matchPath('/proyectos')).toBeNull()
    expect(matchPath('/de/projekte')).toBeNull()
    expect(matchPath('/')).toBeNull()
  })

  it('no reconoce una dirección que no corresponde a ninguna ruta', () => {
    expect(matchPath('/es/lo-que-sea')).toBeNull()
  })

  it('deshace lo que hace buildPath para todas las rutas e idiomas', () => {
    for (const locale of LOCALES) {
      for (const key of ROUTE_KEYS) {
        const params: Record<string, string> = ROUTE_SLUGS[key][locale].includes(':slug')
          ? { slug: 'kudos' }
          : {}
        expect(matchPath(buildPath(key, locale, params))).toEqual({ key, locale, params })
      }
    }
  })
})

describe('translatePath', () => {
  it('mantiene la página al cambiar de idioma', () => {
    expect(translatePath('/es/sobre-mi', 'en')).toBe('/en/about')
    expect(translatePath('/en/projects', 'es')).toBe('/es/proyectos')
  })

  it('conserva los parámetros', () => {
    expect(translatePath('/es/proyectos/kudos', 'en')).toBe('/en/projects/kudos')
  })

  it('lleva al inicio si la dirección no se reconoce, para no generar un 404', () => {
    expect(translatePath('/es/pagina-inventada', 'en')).toBe('/en')
    expect(translatePath('/', 'es')).toBe('/es')
  })
})
