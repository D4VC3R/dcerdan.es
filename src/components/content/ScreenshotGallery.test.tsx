import { act, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import ScreenshotGallery from '@/components/content/ScreenshotGallery'
import type { Screenshot } from '@/data/types'
import { renderWithProviders } from '@/test/render'

const shot = (id: string, label: string): Screenshot => ({
  src: `/${id}.jpg`,
  thumb: `/${id}-mini.jpg`,
  label: { es: label, en: label },
  alt: { es: `Captura de ${label}`, en: `${label} screenshot` },
})

const shots = [shot('portada', 'Portada'), shot('ficha', 'Ficha'), shot('tema', 'Tema oscuro')]

const renderGallery = (screenshots: readonly Screenshot[]) =>
  renderWithProviders(
    <ScreenshotGallery name="Kudos" label="kudos.dcerdan.es" screenshots={screenshots} />,
  )

/** El marco que controla una miniatura. */
const frameOf = (button: HTMLElement): HTMLElement => {
  const id = button.getAttribute('aria-controls')
  const element = id ? document.getElementById(id) : null
  if (!element) throw new Error('La miniatura no controla ningún marco')
  return element
}

describe('ScreenshotGallery', () => {
  it('empieza enseñando la primera captura', () => {
    renderGallery(shots)

    expect(screen.getByRole('img', { name: 'Captura de Portada' })).toHaveAttribute(
      'src',
      '/portada.jpg',
    )
    expect(screen.getByRole('button', { name: 'Captura 1 de 3: Portada' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
  })

  it('al elegir una miniatura la pone en el marco', () => {
    renderGallery(shots)

    const ficha = screen.getByRole('button', { name: 'Captura 2 de 3: Ficha' })
    act(() => {
      ficha.click()
    })

    expect(ficha).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: /Portada/ })).toHaveAttribute('aria-pressed', 'false')
    expect(within(frameOf(ficha)).getByRole('img', { name: 'Captura de Ficha' })).toHaveAttribute(
      'src',
      '/ficha.jpg',
    )
  })

  it('las miniaturas son imágenes pequeñas aparte, no las capturas enteras', () => {
    renderGallery(shots)

    const list = screen.getByRole('list', { name: 'Capturas de Kudos' })
    const thumbs = list.querySelectorAll('img')
    expect([...thumbs].map((img) => img.getAttribute('src'))).toEqual([
      '/portada-mini.jpg',
      '/ficha-mini.jpg',
      '/tema-mini.jpg',
    ])
  })

  it('con una sola captura no pinta miniaturas', () => {
    renderGallery([shot('portada', 'Portada')])

    expect(screen.queryByRole('list')).not.toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Captura de Portada' })).toBeInTheDocument()
  })

  it('sin capturas enseña el hueco pendiente', () => {
    renderGallery([])

    expect(screen.getByText('Captura pendiente')).toBeInTheDocument()
  })
})
