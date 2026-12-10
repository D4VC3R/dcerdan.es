import { screen } from '@testing-library/react'
import userEvent, { type UserEvent } from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import Avatar from '@/features/avatar/Avatar'
import { useAvatar } from '@/features/avatar/context'
import { STORAGE_KEYS } from '@/lib/storage'
import { renderWithProviders } from '@/test/render'

/** Componente de prueba: pide un diálogo como lo haría una tarjeta al pasar
 *  el ratón por encima. */
const Mention = () => {
  const { say } = useAvatar()

  return (
    <button
      type="button"
      onClick={() => {
        say('project', 'kudos')
      }}
    >
      mencionar el proyecto
    </button>
  )
}

const renderAvatar = () =>
  renderWithProviders(
    <>
      <Mention />
      <Avatar />
    </>,
  )

/** Lo que oiría alguien con lector de pantalla. */
const announced = (): string => document.querySelector('[aria-live="polite"]')?.textContent ?? ''

/** El bocadillo, que es decorativo y no tiene rol ni nombre accesible. */
const bubble = (): Element | null => document.querySelector('[aria-hidden="true"].cursor-pointer')

/** La cara también es decorativa y va después del bocadillo, así que es la última. */
const clickFace = async (user: UserEvent, times: number): Promise<void> => {
  const face = [...document.querySelectorAll('[aria-hidden="true"].cursor-pointer')].at(-1)
  if (!face) throw new Error('no se encuentra la cara del avatar')
  for (let i = 0; i < times; i++) await user.click(face)
}

beforeEach(() => {
  localStorage.clear()
})

describe('diálogos del avatar', () => {
  it('saluda al llegar y lo anuncia en una región aria-live', () => {
    renderAvatar()

    expect(announced()).toMatch(/Soy David/)
  })

  it('anuncia el texto completo aunque el bocadillo lo escriba letra a letra', () => {
    renderAvatar()

    // Recién montado el bocadillo todavía no ha escrito nada, pero el texto
    // entero ya está disponible para un lector de pantalla.
    expect(bubble()?.textContent).toBe('')
    expect(announced()).toMatch(/Soy David/)
  })

  it('un mensaje de interacción releva al que estaba puesto', async () => {
    const user = userEvent.setup()
    renderAvatar()

    expect(announced()).toMatch(/Soy David/)

    await user.click(screen.getByRole('button', { name: 'mencionar el proyecto' }))

    expect(announced()).not.toMatch(/Soy David/)
    expect(announced()).toMatch(/proyecto final|Actions/)
  })

  it('con el avatar plegado no se enseña el bocadillo', async () => {
    const user = userEvent.setup()
    renderAvatar()

    expect(bubble()).not.toBeNull()

    await user.click(screen.getByRole('button', { name: 'Ocultar el avatar' }))

    expect(bubble()).toBeNull()
    // El anuncio sigue en pie: plegarlo esconde el dibujo, no lo que dice.
    expect(announced()).toMatch(/Soy David/)
  })

  it('tres clics seguidos entregan el logro de insistente', async () => {
    const user = userEvent.setup()
    renderAvatar()

    await clickFace(user, 3)

    expect(announced()).toMatch(/toma tu logro/)
    expect(localStorage.getItem(STORAGE_KEYS.achievements)).toContain('insistent')
  })

  it('si el logro ya estaba conseguido, los tres clics tienen otra respuesta', async () => {
    const user = userEvent.setup()
    localStorage.setItem(STORAGE_KEYS.achievements, JSON.stringify(['insistent']))
    renderAvatar()

    await clickFace(user, 3)

    expect(announced()).toMatch(/en vano/)
  })
})
