import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import Avatar from '@/features/avatar/Avatar'
import { STORAGE_KEYS } from '@/lib/storage'
import { renderWithProviders } from '@/test/render'

beforeEach(() => {
  localStorage.clear()
})

describe('Avatar', () => {
  it('se puede plegar, y lo recuerda para la siguiente visita', async () => {
    const user = userEvent.setup()
    renderWithProviders(<Avatar />)

    await user.click(screen.getByRole('button', { name: 'Ocultar el avatar' }))

    expect(screen.getByRole('button', { name: 'Mostrar el avatar' })).toBeInTheDocument()
    expect(localStorage.getItem(STORAGE_KEYS.avatar)).toBe('collapsed')
  })

  it('arranca plegado si esa era la preferencia guardada', () => {
    localStorage.setItem(STORAGE_KEYS.avatar, 'collapsed')

    renderWithProviders(<Avatar />)

    expect(screen.getByRole('button', { name: 'Mostrar el avatar' })).toBeInTheDocument()
  })

  it('vuelve a desplegarse y lo recuerda', async () => {
    const user = userEvent.setup()
    localStorage.setItem(STORAGE_KEYS.avatar, 'collapsed')
    renderWithProviders(<Avatar />)

    await user.click(screen.getByRole('button', { name: 'Mostrar el avatar' }))

    expect(screen.getByRole('button', { name: 'Ocultar el avatar' })).toBeInTheDocument()
    expect(localStorage.getItem(STORAGE_KEYS.avatar)).toBe('expanded')
  })

  it('no enseña la cara a los lectores de pantalla, por decorativa', () => {
    const { container } = renderWithProviders(<Avatar />)

    const faces = container.querySelectorAll('svg')
    expect(faces.length).toBeGreaterThan(0)
    for (const face of faces) {
      expect(face).toHaveAttribute('aria-hidden', 'true')
    }
  })

  it('deja el único botón enfocable donde toca: plegar, no la cara', async () => {
    const user = userEvent.setup()
    renderWithProviders(<Avatar />)

    await user.tab()

    expect(screen.getByRole('button', { name: 'Ocultar el avatar' })).toHaveFocus()

    await user.tab()
    expect(screen.getByRole('button', { name: 'Ocultar el avatar' })).not.toHaveFocus()
  })
})
