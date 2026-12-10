import { screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import CareerMap from '@/components/content/CareerMap'
import { career } from '@/data/career'
import { renderWithProviders } from '@/test/render'

describe('CareerMap', () => {
  it('pinta los hitos en orden como una lista ordenada', () => {
    renderWithProviders(<CareerMap milestones={career} />)

    const list = screen.getByRole('list')
    expect(list.tagName).toBe('OL')

    const items = within(list).getAllByRole('listitem')
    expect(items).toHaveLength(career.length)
    career.forEach((milestone, index) => {
      expect(items[index]).toHaveTextContent(milestone.title.es)
    })
  })

  it('anuncia a los lectores de pantalla cuál es el último paso', () => {
    renderWithProviders(<CareerMap milestones={career} />)

    const latest = screen
      .getAllByRole('listitem')
      .filter((item) => within(item).queryByText('Último paso'))

    expect(latest).toHaveLength(1)
    expect(latest[0]).toHaveTextContent('GB Grupajes')
  })
})
