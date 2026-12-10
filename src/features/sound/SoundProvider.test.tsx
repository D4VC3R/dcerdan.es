import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import SoundToggle from '@/features/sound/SoundToggle'
import { useSound } from '@/features/sound/context'
import { STORAGE_KEYS } from '@/lib/storage'
import { renderWithProviders } from '@/test/render'

// jsdom no trae Web Audio: este doble permite contar los osciladores creados.
const createOscillator = vi.fn(() => ({
  type: 'square',
  frequency: { setValueAtTime: vi.fn() },
  connect: vi.fn(),
  start: vi.fn(),
  stop: vi.fn(),
}))

const createGain = vi.fn(() => ({
  gain: { setValueAtTime: vi.fn(), exponentialRampToValueAtTime: vi.fn() },
  connect: vi.fn(),
}))

class FakeAudioContext {
  state = 'running'
  currentTime = 0
  destination = {}
  createOscillator = createOscillator
  createGain = createGain
  resume = vi.fn()
  close = vi.fn()
}

const Noisy = () => {
  const { play } = useSound()

  return (
    <button
      type="button"
      onClick={() => {
        play('hover')
      }}
    >
      hacer ruido
    </button>
  )
}

const renderSound = () =>
  renderWithProviders(
    <>
      <SoundToggle />
      <Noisy />
    </>,
  )

const originalAudioContext = window.AudioContext

beforeEach(() => {
  localStorage.clear()
  createOscillator.mockClear()
  createGain.mockClear()
  window.AudioContext = FakeAudioContext as unknown as typeof AudioContext
})

afterEach(() => {
  window.AudioContext = originalAudioContext
})

describe('sonido', () => {
  it('arranca en silencio: pedir un sonido no llega a crear ningún oscilador', async () => {
    const user = userEvent.setup()
    renderSound()

    expect(screen.getByRole('button', { name: 'Activar el sonido' })).toHaveAttribute(
      'aria-pressed',
      'false',
    )

    await user.click(screen.getByRole('button', { name: 'hacer ruido' }))

    expect(createOscillator).not.toHaveBeenCalled()
  })

  it('al activarlo suena y la preferencia se recuerda', async () => {
    const user = userEvent.setup()
    renderSound()

    await user.click(screen.getByRole('button', { name: 'Activar el sonido' }))

    // El propio interruptor confirma con un sonido.
    expect(createOscillator).toHaveBeenCalled()
    expect(localStorage.getItem(STORAGE_KEYS.sound)).toBe('on')

    createOscillator.mockClear()
    await user.click(screen.getByRole('button', { name: 'hacer ruido' }))
    expect(createOscillator).toHaveBeenCalled()
  })

  it('al apagarlo deja de sonar y no se despide con un pitido', async () => {
    const user = userEvent.setup()
    renderSound()

    await user.click(screen.getByRole('button', { name: 'Activar el sonido' }))
    createOscillator.mockClear()

    await user.click(screen.getByRole('button', { name: 'Silenciar el sonido' }))

    expect(createOscillator).not.toHaveBeenCalled()
    expect(localStorage.getItem(STORAGE_KEYS.sound)).toBe('off')
  })

  it('recuerda que estaba activado en la visita anterior', async () => {
    const user = userEvent.setup()
    localStorage.setItem(STORAGE_KEYS.sound, 'on')
    renderSound()

    expect(screen.getByRole('button', { name: 'Silenciar el sonido' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )

    await user.click(screen.getByRole('button', { name: 'hacer ruido' }))
    expect(createOscillator).toHaveBeenCalled()
  })
})
