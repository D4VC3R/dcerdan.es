import { render } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { useKeySequence } from '@/hooks/useKeySequence'

const SEQUENCE = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'b', 'a'] as const

const Listener = ({ onComplete }: { readonly onComplete: () => void }) => {
  useKeySequence(SEQUENCE, onComplete)
  return null
}

const setup = () => {
  const onComplete = vi.fn()
  render(<Listener onComplete={onComplete} />)
  return { user: userEvent.setup(), onComplete }
}

describe('useKeySequence', () => {
  it('avisa al completar la secuencia', async () => {
    const { user, onComplete } = setup()

    await user.keyboard('{ArrowUp}{ArrowUp}{ArrowDown}ba')

    expect(onComplete).toHaveBeenCalledTimes(1)
  })

  it('no avisa si una tecla se sale de la secuencia', async () => {
    const { user, onComplete } = setup()

    await user.keyboard('{ArrowUp}{ArrowUp}x{ArrowDown}ba')

    expect(onComplete).not.toHaveBeenCalled()
  })

  it('acepta la secuencia aunque vaya precedida de teclas repetidas', async () => {
    const { user, onComplete } = setup()

    await user.keyboard('{ArrowUp}{ArrowUp}{ArrowUp}{ArrowDown}ba')

    expect(onComplete).toHaveBeenCalledTimes(1)
  })

  it('no distingue mayúsculas', async () => {
    const { user, onComplete } = setup()

    await user.keyboard('{ArrowUp}{ArrowUp}{ArrowDown}BA')

    expect(onComplete).toHaveBeenCalledTimes(1)
  })
})
