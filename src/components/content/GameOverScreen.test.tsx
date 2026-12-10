import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import GameOverScreen from '@/components/content/GameOverScreen'
import { renderWithProviders } from '@/test/render'

describe('GameOverScreen', () => {
  it('el título de la página es el aviso, no el "GAME OVER" decorativo', () => {
    renderWithProviders(<GameOverScreen />)

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Aquí no hay nada')
    expect(screen.getByText('GAME OVER')).toHaveAttribute('aria-hidden', 'true')
  })

  it('ofrece volver al inicio y ver los proyectos en el idioma activo', () => {
    renderWithProviders(<GameOverScreen />, { locale: 'en', route: '/en/nada' })

    expect(screen.getByRole('link', { name: 'Back to home' })).toHaveAttribute('href', '/en')
    expect(screen.getByRole('link', { name: 'See projects' })).toHaveAttribute(
      'href',
      '/en/projects',
    )
  })
})
