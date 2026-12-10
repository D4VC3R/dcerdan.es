import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import LocaleSwitch from '@/i18n/LocaleSwitch'
import { renderWithProviders } from '@/test/render'

describe('LocaleSwitch', () => {
  it('mantiene la página al cambiar de idioma', () => {
    renderWithProviders(<LocaleSwitch />, { locale: 'es', route: '/es/proyectos/kudos' })

    expect(screen.getByRole('link', { name: 'Inglés' })).toHaveAttribute(
      'href',
      '/en/projects/kudos',
    )
  })

  it('marca el idioma activo con aria-current', () => {
    renderWithProviders(<LocaleSwitch />, { locale: 'es', route: '/es' })

    expect(screen.getByRole('link', { name: 'Español' })).toHaveAttribute('aria-current', 'true')
    expect(screen.getByRole('link', { name: 'Inglés' })).not.toHaveAttribute('aria-current')
  })

  it('traduce las etiquetas al idioma activo', () => {
    renderWithProviders(<LocaleSwitch />, { locale: 'en', route: '/en' })

    expect(screen.getByRole('link', { name: 'Spanish' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'English' })).toBeInTheDocument()
  })

  it('anuncia cada enlace con hreflang para que se sepa a qué versión lleva', () => {
    renderWithProviders(<LocaleSwitch />, { locale: 'es', route: '/es' })

    expect(screen.getByRole('link', { name: 'Inglés' })).toHaveAttribute('hreflang', 'en')
  })
})
