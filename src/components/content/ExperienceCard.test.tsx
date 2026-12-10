import { screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import ExperienceCard from '@/components/content/ExperienceCard'
import type { ExperienceItem } from '@/data/types'
import { renderWithProviders } from '@/test/render'

const job: ExperienceItem = {
  id: 'ejemplo',
  company: 'Ejemplo S.L.',
  role: { es: 'Desarrollador web', en: 'Web developer' },
  from: '2026-03',
  to: '2026-09',
  summary: { es: 'Un resumen.', en: 'A summary.' },
  highlights: {
    es: ['Primer logro.', 'Segundo logro.'],
    en: ['First highlight.', 'Second highlight.'],
  },
  stack: ['PHP'],
  illustration: 'truck',
}

describe('ExperienceCard', () => {
  it('enseña el periodo formateado, el puesto y los logros como lista', () => {
    renderWithProviders(<ExperienceCard job={job} />)

    const card = screen.getByRole('article', { name: 'Desarrollador web' })
    expect(within(card).getByText('marzo – septiembre de 2026')).toBeInTheDocument()
    expect(within(card).getByText('Ejemplo S.L.')).toBeInTheDocument()

    const items = within(card)
      .getAllByRole('listitem')
      .map((item) => item.textContent)
    expect(items).toEqual(expect.arrayContaining(['Primer logro.', 'Segundo logro.']))
  })
})
