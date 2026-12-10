import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import CvLink from '@/components/content/CvLink'
import { renderWithProviders } from '@/test/render'

const cv = { es: '/cv/cv-es.pdf', en: '/cv/cv-en.pdf' } as const

describe('CvLink', () => {
  it('descarga el CV del idioma de la página, sin abrir otra pestaña', () => {
    renderWithProviders(<CvLink cv={cv} />)

    const link = screen.getByRole('link', { name: 'Descargar el CV en PDF' })
    expect(link).toHaveAttribute('href', '/cv/cv-es.pdf')
    expect(link).toHaveAttribute('download')
    expect(link).not.toHaveAttribute('target')
  })

  it('en inglés enlaza el CV en inglés', () => {
    renderWithProviders(<CvLink cv={cv} />, { locale: 'en', route: '/en' })

    expect(screen.getByRole('link', { name: 'Download my CV as PDF' })).toHaveAttribute(
      'href',
      '/cv/cv-en.pdf',
    )
  })

  it('sin CV no pinta nada', () => {
    renderWithProviders(<CvLink cv={undefined} />)

    expect(screen.queryByRole('link')).toBeNull()
  })
})
