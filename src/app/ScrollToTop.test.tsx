import { act, render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes, useNavigate } from 'react-router'
import { afterEach, describe, expect, it, vi } from 'vitest'
import ScrollToTop from '@/app/ScrollToTop'

const Links = () => {
  const navigate = useNavigate()

  return (
    <>
      <button type="button" onClick={() => void navigate('/es/proyectos')}>
        Proyectos
      </button>
      <button type="button" onClick={() => void navigate('/en/about')}>
        English
      </button>
      <button type="button" onClick={() => void navigate(-1)}>
        Atrás
      </button>
    </>
  )
}

const renderAt = (route: string) => {
  const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined)
  render(
    <MemoryRouter initialEntries={[route]}>
      <ScrollToTop />
      <Routes>
        <Route path="*" element={<Links />} />
      </Routes>
    </MemoryRouter>,
  )
  return scrollTo
}

const click = (name: string) => {
  act(() => {
    screen.getByRole('button', { name }).click()
  })
}

describe('ScrollToTop', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('no mueve la página al cargarla', () => {
    const scrollTo = renderAt('/es/sobre-mi')

    expect(scrollTo).not.toHaveBeenCalled()
  })

  it('vuelve arriba al abrir otra página', () => {
    const scrollTo = renderAt('/es/sobre-mi')

    click('Proyectos')

    expect(scrollTo).toHaveBeenCalledExactlyOnceWith({ top: 0, left: 0, behavior: 'instant' })
  })

  it('al cambiar de idioma se queda donde estaba', () => {
    const scrollTo = renderAt('/es/sobre-mi')

    click('English')

    expect(scrollTo).not.toHaveBeenCalled()
  })

  it('al volver atrás deja la posición al navegador', () => {
    const scrollTo = renderAt('/es/sobre-mi')
    click('Proyectos')
    scrollTo.mockClear()

    click('Atrás')

    expect(scrollTo).not.toHaveBeenCalled()
  })
})
