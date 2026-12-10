import { act, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import StackInventory from '@/components/content/StackInventory'
import type { StackItem } from '@/data/types'
import { renderWithProviders } from '@/test/render'

const items: readonly StackItem[] = [
  {
    id: 'php',
    name: 'PHP',
    monogram: 'PHP',
    level: 'solid',
    note: { es: 'Nota de PHP.', en: 'PHP note.' },
  },
  {
    id: 'react',
    name: 'React',
    monogram: 'RE',
    level: 'solid',
    note: { es: 'Nota de React.', en: 'React note.' },
  },
]

describe('StackInventory', () => {
  it('sin elegir nada enseña la primera tecnología', () => {
    renderWithProviders(<StackInventory items={items} />)

    expect(screen.getByRole('button', { name: 'PHP' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByText('Nota de PHP.')).toBeInTheDocument()
  })

  it('al enfocar una casilla la marca y enseña su nota en la ventana', () => {
    renderWithProviders(<StackInventory items={items} />)

    const react = screen.getByRole('button', { name: 'React' })
    act(() => {
      react.focus()
    })

    expect(react).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: 'PHP' })).toHaveAttribute('aria-pressed', 'false')
    expect(screen.getByText('Nota de React.')).toBeInTheDocument()
    expect(screen.queryByText('Nota de PHP.')).not.toBeInTheDocument()
  })
})
