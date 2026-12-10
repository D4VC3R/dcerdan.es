import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import ActionLink from '@/components/ui/ActionLink'
import { renderWithProviders } from '@/test/render'

describe('ActionLink', () => {
  it('lleva a una dirección interna sin abrir otra pestaña', () => {
    renderWithProviders(<ActionLink to="/es/proyectos">Proyectos</ActionLink>)

    const link = screen.getByRole('link', { name: 'Proyectos' })
    expect(link).toHaveAttribute('href', '/es/proyectos')
    expect(link).not.toHaveAttribute('target')
  })

  it('abre los enlaces externos en otra pestaña y lo avisa', () => {
    renderWithProviders(
      <ActionLink to="https://github.com/D4VC3R" external>
        GitHub
      </ActionLink>,
    )

    const link = screen.getByRole('link', { name: /GitHub/ })
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', expect.stringContaining('noopener'))
    expect(link).toHaveAccessibleName(/pestaña nueva/i)
  })

  it('avisa al pulsarlo a quien lo pida', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    renderWithProviders(
      <ActionLink to="https://github.com/D4VC3R" external onClick={onClick}>
        GitHub
      </ActionLink>,
    )

    await user.click(screen.getByRole('link', { name: /GitHub/ }))

    expect(onClick).toHaveBeenCalledOnce()
  })
})
