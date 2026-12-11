import { screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { profile } from '@/data/profile'
import AboutPage from '@/pages/AboutPage'
import { renderWithProviders } from '@/test/render'

describe('AboutPage', () => {
  it('la cabecera solo lleva el título y la intro de la sección', () => {
    renderWithProviders(<AboutPage />, { route: '/es/sobre-mi' })

    const heading = screen.getByRole('heading', { level: 1, name: 'Sobre mí' })
    const intro = screen.getByText(/^Quién soy, de dónde vengo/)
    expect(heading.parentElement?.children).toHaveLength(2)
    expect(intro.parentElement).toBe(heading.parentElement)
  })

  it('la presentación, la disponibilidad y el CV van en su propia franja', () => {
    renderWithProviders(<AboutPage />, { route: '/es/sobre-mi' })

    const band = screen.getByRole('region', { name: 'Quién soy' })
    for (const paragraph of profile.intro.es) {
      expect(within(band).getByText(paragraph)).toBeInTheDocument()
    }
    // La disponibilidad y el CV van juntos en el panel lateral.
    const aside = within(band).getByRole('complementary', { name: 'Disponibilidad' })
    expect(within(aside).getByText(profile.availability.es)).toBeInTheDocument()
    expect(within(aside).getByRole('link', { name: /CV/ })).toBeInTheDocument()
  })
})
