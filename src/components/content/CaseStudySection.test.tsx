import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import CaseStudySection from '@/components/content/CaseStudySection'
import type { DecisionsSection, TextSection } from '@/data/types'
import { renderWithProviders } from '@/test/render'

const text: TextSection = {
  id: 'problema',
  kind: 'text',
  title: { es: 'Qué resuelve', en: 'What it does' },
  body: { es: ['Primer párrafo.', 'Segundo párrafo.'], en: ['First.', 'Second.'] },
}

const decisions: DecisionsSection = {
  id: 'decisiones',
  kind: 'decisions',
  title: { es: 'Decisiones técnicas', en: 'Technical decisions' },
  items: [
    {
      id: 'puntos',
      title: { es: 'Puntos únicos', en: 'Unique points' },
      body: { es: 'Cuerpo de la primera.', en: 'First body.' },
    },
    {
      id: 'rachas',
      title: { es: 'Rachas', en: 'Streaks' },
      body: { es: 'Cuerpo de la segunda.', en: 'Second body.' },
    },
  ],
}

describe('CaseStudySection', () => {
  it('un apartado de texto pinta sus párrafos bajo el título', () => {
    renderWithProviders(<CaseStudySection section={text} anchorId="apartado-problema" />)

    expect(screen.getByRole('heading', { level: 2, name: 'Qué resuelve' })).toBeInTheDocument()
    expect(screen.getByText('Primer párrafo.')).toBeInTheDocument()
    expect(screen.getByText('Segundo párrafo.')).toBeInTheDocument()
  })

  it('un apartado de decisiones pinta un encabezado por decisión', () => {
    renderWithProviders(<CaseStudySection section={decisions} anchorId="apartado-decisiones" />)

    const headings = screen.getAllByRole('heading', { level: 3 })
    expect(headings.map((heading) => heading.textContent)).toEqual(['Puntos únicos', 'Rachas'])
    expect(screen.getByText('Cuerpo de la segunda.')).toBeInTheDocument()
  })
})
