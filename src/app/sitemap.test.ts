import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { buildPath, ROUTE_KEYS, SITE_URL } from '@/app/routes'
import { projects } from '@/data/projects'
import { LOCALES } from '@/i18n/locales'

// Compara el sitemap estático con las rutas que la aplicación sabe servir.
const read = (name: string): string => readFileSync(resolve(process.cwd(), 'public', name), 'utf8')

const expectedUrls = (): string[] => {
  const urls: string[] = []

  for (const locale of LOCALES) {
    for (const key of ROUTE_KEYS) {
      if (key === 'project') {
        for (const project of projects) {
          urls.push(`${SITE_URL}${buildPath('project', locale, { slug: project.slug })}`)
        }
        continue
      }
      urls.push(`${SITE_URL}${buildPath(key, locale)}`)
    }
  }

  return urls.sort()
}

const listedUrls = (): string[] =>
  [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1] ?? '').sort()

describe('sitemap.xml', () => {
  it('recoge todas las rutas de la web y ninguna de más', () => {
    expect(listedUrls()).toEqual(expectedUrls())
  })

  it('cada dirección declara su equivalente en el otro idioma', () => {
    const sitemap = read('sitemap.xml')

    for (const locale of LOCALES) {
      expect(sitemap).toContain(`hreflang="${locale}"`)
    }
    expect(sitemap).toContain('hreflang="x-default"')
  })
})

describe('robots.txt', () => {
  it('deja pasar a los buscadores y les dice dónde está el sitemap', () => {
    const robots = read('robots.txt')

    expect(robots).toContain('User-agent: *')
    expect(robots).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`)
    expect(robots).not.toContain('Disallow: /\n')
  })
})
