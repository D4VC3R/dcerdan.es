import { act, fireEvent, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useNavigate } from 'react-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { buildPath } from '@/app/routes'
import AchievementToast from '@/features/achievements/AchievementToast'
import AchievementsCounter from '@/features/achievements/AchievementsCounter'
import { TOUR_ROUTES } from '@/features/achievements/achievements'
import { useAchievements } from '@/features/achievements/context'
import { STORAGE_KEYS } from '@/lib/storage'
import { renderWithProviders } from '@/test/render'

// Botones de prueba para desbloquear y para navegar, junto al aviso y el contador de verdad.
const Harness = () => {
  const { unlock } = useAchievements()
  const navigate = useNavigate()

  return (
    <>
      <button
        type="button"
        onClick={() => {
          unlock('theme')
        }}
      >
        desbloquear
      </button>
      {TOUR_ROUTES.map((route) => (
        <button
          key={route}
          type="button"
          onClick={() => {
            void navigate(buildPath(route, 'es'))
          }}
        >
          ir a {route}
        </button>
      ))}
      <AchievementToast />
      <AchievementsCounter />
    </>
  )
}

beforeEach(() => {
  localStorage.clear()
})

afterEach(() => {
  vi.useRealTimers()
})

describe('AchievementsProvider', () => {
  it('desbloquear enseña el aviso, lo guarda y sube el contador', async () => {
    const user = userEvent.setup()
    renderWithProviders(<Harness />)

    await user.click(screen.getByRole('button', { name: 'desbloquear' }))

    expect(screen.getByRole('status')).toHaveTextContent('Luces')
    expect(localStorage.getItem(STORAGE_KEYS.achievements)).toBe('["theme"]')
    expect(screen.getByRole('button', { name: 'Logros 1/8' })).toBeInTheDocument()
  })

  it('desbloquear dos veces no repite el aviso', async () => {
    const user = userEvent.setup()
    renderWithProviders(<Harness />)

    await user.click(screen.getByRole('button', { name: 'desbloquear' }))
    await user.click(screen.getByRole('button', { name: 'Cerrar el aviso' }))
    await user.click(screen.getByRole('button', { name: 'desbloquear' }))

    expect(screen.getByRole('status')).toBeEmptyDOMElement()
    expect(screen.getByRole('button', { name: 'Logros 1/8' })).toBeInTheDocument()
  })

  it('tras visitar las cinco secciones llega "Turista"', async () => {
    const user = userEvent.setup()
    renderWithProviders(<Harness />, { route: '/es' })

    for (const route of TOUR_ROUTES.slice(1)) {
      await user.click(screen.getByRole('button', { name: `ir a ${route}` }))
    }

    expect(screen.getByRole('status')).toHaveTextContent('Turista')
  })

  it('el aviso se cierra solo a los cinco segundos', () => {
    vi.useFakeTimers()
    renderWithProviders(<Harness />)

    fireEvent.click(screen.getByRole('button', { name: 'desbloquear' }))
    expect(screen.getByRole('status')).toHaveTextContent('Luces')

    act(() => {
      vi.advanceTimersByTime(5000)
    })
    expect(screen.getByRole('status')).toBeEmptyDOMElement()
  })

  it('el contador abre la lista de logros y se cierra con Escape', async () => {
    const user = userEvent.setup()
    renderWithProviders(<Harness />)

    const counter = screen.getByRole('button', { name: 'Logros 0/8' })
    counter.focus()
    await user.keyboard('{Enter}')

    expect(counter).toHaveAttribute('aria-expanded', 'true')
    const list = screen.getByRole('list')
    expect(within(list).getAllByRole('listitem')).toHaveLength(8)
    expect(within(list).getAllByText(/^Sin desbloquear/)).toHaveLength(8)

    await user.keyboard('{Escape}')
    expect(counter).toHaveAttribute('aria-expanded', 'false')
    expect(counter).toHaveFocus()
  })

  it('los pendientes enseñan la pista, menos los secretos', async () => {
    const user = userEvent.setup()
    renderWithProviders(<Harness />)

    await user.click(screen.getByRole('button', { name: 'Logros 0/8' }))

    const list = screen.getByRole('list')
    expect(within(list).getByText('Visitar todas las secciones')).toBeInTheDocument()
    expect(within(list).queryByText('Tres clics seguidos al avatar')).toBeNull()
    expect(within(list).queryByText('Ya sabes cuál')).toBeNull()
    expect(within(list).getAllByText('Logro secreto')).toHaveLength(2)
  })

  it('un secreto conseguido enseña su título y su pista', async () => {
    const user = userEvent.setup()
    localStorage.setItem(STORAGE_KEYS.achievements, JSON.stringify(['konami']))
    renderWithProviders(<Harness />)

    await user.click(screen.getByRole('button', { name: 'Logros 1/8' }))

    const list = screen.getByRole('list')
    expect(within(list).getByText('Código secreto')).toBeInTheDocument()
    expect(within(list).getByText('Ya sabes cuál')).toBeInTheDocument()
    expect(within(list).getAllByText('Logro secreto')).toHaveLength(1)
  })
})
