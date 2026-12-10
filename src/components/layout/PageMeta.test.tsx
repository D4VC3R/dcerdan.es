import { describe, expect, it } from 'vitest'
import PageMeta from '@/components/layout/PageMeta'
import { renderWithProviders } from '@/test/render'

// React 19 sube las etiquetas al <head>: se comprueba el documento, no lo que
// devuelve el componente.
const headLinks = (rel: string): [string | null, string | null][] =>
  [...document.head.querySelectorAll(`link[rel="${rel}"]`)].map((link) => [
    link.getAttribute('hreflang'),
    link.getAttribute('href'),
  ])

describe('PageMeta', () => {
  it('compone el título con el nombre detrás', () => {
    renderWithProviders(<PageMeta title="Proyectos" description="Una descripción." />, {
      route: '/es/proyectos',
    })

    expect(document.title).toBe('Proyectos — David Cerdán')
  })

  it('apunta la canónica a la dirección actual', () => {
    renderWithProviders(<PageMeta title="Proyectos" description="Una descripción." />, {
      route: '/es/proyectos',
    })

    expect(headLinks('canonical')).toEqual([[null, 'https://dcerdan.es/es/proyectos']])
  })

  it('enlaza cada idioma con su traducción exacta, no con el inicio', () => {
    renderWithProviders(<PageMeta title="Kudos" description="Una descripción." />, {
      route: '/es/proyectos/kudos',
    })

    expect(headLinks('alternate')).toEqual([
      ['es', 'https://dcerdan.es/es/proyectos/kudos'],
      ['en', 'https://dcerdan.es/en/projects/kudos'],
      ['x-default', 'https://dcerdan.es/es'],
    ])
  })

  it('pide que no se indexe solo cuando se le dice', () => {
    const { unmount } = renderWithProviders(
      <PageMeta title="Proyectos" description="Una descripción." />,
      { route: '/es/proyectos' },
    )
    expect(document.head.querySelector('meta[name="robots"]')).toBeNull()
    unmount()

    renderWithProviders(<PageMeta title="Aquí no hay nada" description="No existe." noIndex />, {
      route: '/es/inventada',
    })
    expect(document.head.querySelector('meta[name="robots"]')).toHaveAttribute('content', 'noindex')
  })
})
