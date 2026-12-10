import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import ThemeToggle from '@/features/theme/ThemeToggle'
import { STORAGE_KEYS } from '@/lib/storage'
import { renderWithProviders } from '@/test/render'

beforeEach(() => {
  delete document.documentElement.dataset.theme
  localStorage.clear()
})

describe('ThemeToggle', () => {
  it('parte del tema oscuro cuando no hay preferencia guardada', () => {
    renderWithProviders(<ThemeToggle />)

    expect(screen.getByRole('button', { name: 'Cambiar a tema claro' })).toBeInTheDocument()
  })

  it('respeta el tema que ya está aplicado en el documento', () => {
    document.documentElement.dataset.theme = 'light'

    renderWithProviders(<ThemeToggle />)

    expect(screen.getByRole('button', { name: 'Cambiar a tema oscuro' })).toBeInTheDocument()
  })

  it('cambia el tema del documento al pulsarlo', async () => {
    const user = userEvent.setup()
    renderWithProviders(<ThemeToggle />)

    await user.click(screen.getByRole('button'))

    expect(document.documentElement.dataset.theme).toBe('light')
  })

  it('guarda la preferencia para la siguiente visita', async () => {
    const user = userEvent.setup()
    renderWithProviders(<ThemeToggle />)

    await user.click(screen.getByRole('button'))

    expect(localStorage.getItem(STORAGE_KEYS.theme)).toBe('light')
  })

  it('vuelve al tema de partida al pulsarlo dos veces', async () => {
    const user = userEvent.setup()
    renderWithProviders(<ThemeToggle />)

    await user.click(screen.getByRole('button'))
    await user.click(screen.getByRole('button'))

    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(localStorage.getItem(STORAGE_KEYS.theme)).toBe('dark')
  })

  it('al pulsarlo deja guardado el logro de cambiar el tema', async () => {
    const user = userEvent.setup()
    renderWithProviders(<ThemeToggle />)

    await user.click(screen.getByRole('button'))

    expect(localStorage.getItem(STORAGE_KEYS.achievements)).toBe('["theme"]')
  })

  it('anuncia a dónde lleva el botón, no en qué tema estás', async () => {
    const user = userEvent.setup()
    renderWithProviders(<ThemeToggle />)

    await user.click(screen.getByRole('button'))

    expect(screen.getByRole('button', { name: 'Cambiar a tema oscuro' })).toBeInTheDocument()
  })
})
