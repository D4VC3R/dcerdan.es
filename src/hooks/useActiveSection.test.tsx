import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useActiveSection } from '@/hooks/useActiveSection'

const IDS = ['apartado-uno', 'apartado-dos'] as const

// Coloca cada apartado a esa distancia del borde de arriba de la ventana y avisa de un scroll.
const scrollTo = (tops: Readonly<Record<(typeof IDS)[number], number>>): void => {
  for (const id of IDS) {
    const element = document.getElementById(id)
    if (!element) throw new Error(`No existe #${id}`)
    vi.spyOn(element, 'getBoundingClientRect').mockReturnValue({ top: tops[id] } as DOMRect)
  }
  act(() => {
    window.dispatchEvent(new Event('scroll'))
  })
}

describe('useActiveSection', () => {
  beforeEach(() => {
    // La medida se hace en el siguiente fotograma; aquí, en el momento.
    vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
      callback(0)
      return 0
    })
    vi.stubGlobal('innerHeight', 1000)
    for (const id of IDS) {
      const section = document.createElement('section')
      section.id = id
      document.body.append(section)
    }
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
    document.body.replaceChildren()
  })

  it('devuelve el último apartado cuyo principio ha pasado la línea de lectura', () => {
    const { result } = renderHook(() => useActiveSection(IDS))

    scrollTo({ 'apartado-uno': -800, 'apartado-dos': 250 })
    expect(result.current).toBe('apartado-dos')

    scrollTo({ 'apartado-uno': -100, 'apartado-dos': 900 })
    expect(result.current).toBe('apartado-uno')
  })

  it('tras un salto hasta arriba del todo no marca ninguno', () => {
    const { result } = renderHook(() => useActiveSection(IDS))

    scrollTo({ 'apartado-uno': -800, 'apartado-dos': 250 })
    scrollTo({ 'apartado-uno': 700, 'apartado-dos': 1800 })
    expect(result.current).toBeNull()
  })
})
