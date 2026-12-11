import { act, screen, within } from '@testing-library/react'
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

/** La ventana que controla una casilla, que es la que lee el lector de pantalla. */
const windowOf = (button: HTMLElement): HTMLElement => {
  const id = button.getAttribute('aria-controls')
  const element = id ? document.getElementById(id) : null
  if (!element) throw new Error('La casilla no controla ninguna ventana')
  return element
}

describe('StackInventory', () => {
  it('sin elegir nada enseña la primera tecnología', () => {
    renderWithProviders(<StackInventory items={items} />)

    const php = screen.getByRole('button', { name: 'PHP' })
    expect(php).toHaveAttribute('aria-pressed', 'true')
    expect(within(windowOf(php)).getByText('Nota de PHP.')).toBeInTheDocument()
  })

  it('al enfocar una casilla la marca y enseña su nota en la ventana', () => {
    renderWithProviders(<StackInventory items={items} />)

    const react = screen.getByRole('button', { name: 'React' })
    act(() => {
      react.focus()
    })

    expect(react).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: 'PHP' })).toHaveAttribute('aria-pressed', 'false')
    const noteWindow = windowOf(react)
    expect(within(noteWindow).getByText('Nota de React.')).toBeInTheDocument()
    expect(within(noteWindow).queryByText('Nota de PHP.')).not.toBeInTheDocument()
  })

  it('reserva el alto de todas las notas sin que el lector de pantalla las lea', () => {
    renderWithProviders(<StackInventory items={items} />)

    // Cada nota está una vez oculta, para dar el alto a la ventana, y la elegida otra vez en ella.
    for (const note of ['Nota de PHP.', 'Nota de React.']) {
      const hidden = screen
        .getAllByText(note)
        .filter((element) => element.closest('[aria-hidden="true"]'))
      expect(hidden).toHaveLength(1)
    }
    expect(screen.getByText('Nota de PHP.', { ignore: '[aria-hidden="true"] *' })).toBeVisible()
  })
})
