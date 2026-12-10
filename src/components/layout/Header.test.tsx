import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import Header from '@/components/layout/Header'
import { renderWithProviders } from '@/test/render'

beforeEach(() => {
  delete document.documentElement.dataset.theme
  localStorage.clear()
})

const navLinkNames = (): string[] =>
  within(screen.getByRole('navigation', { name: 'Navegación principal' }))
    .getAllByRole('link')
    .map((link) => link.textContent)

const menuButton = (): HTMLElement => screen.getByRole('button', { name: /menú/i })

describe('Header', () => {
  it('ofrece las cinco secciones de la web', () => {
    renderWithProviders(<Header />)

    expect(navLinkNames()).toEqual(['Inicio', 'Proyectos', 'Sobre mí', 'Stack', 'Contacto'])
  })

  it('enlaza a las direcciones del idioma activo', () => {
    renderWithProviders(<Header />, { locale: 'en', route: '/en' })

    expect(screen.getByRole('link', { name: 'Projects' })).toHaveAttribute('href', '/en/projects')
    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('href', '/en/about')
  })

  it('marca la sección actual con aria-current', () => {
    renderWithProviders(<Header />, { route: '/es/proyectos' })

    expect(screen.getByRole('link', { name: 'Proyectos' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: 'Inicio' })).not.toHaveAttribute('aria-current')
  })

  it('se recorre entero con el tabulador, sin trampas de foco', async () => {
    const user = userEvent.setup()
    renderWithProviders(<Header />)

    const reached: string[] = []
    for (let step = 0; step < 11; step += 1) {
      await user.tab()
      const focused = document.activeElement
      reached.push(focused?.getAttribute('aria-label') ?? focused?.textContent ?? '')
    }

    // Tras la marca: el menú y después el panel (enlaces, idiomas, sonido y tema),
    // en el mismo orden en que se leen en pantalla en móvil y en escritorio.
    expect(reached.slice(1)).toEqual([
      'Abrir menú',
      'Inicio',
      'Proyectos',
      'Sobre mí',
      'Stack',
      'Contacto',
      'Español',
      'Inglés',
      'Activar el sonido',
      'Cambiar a tema claro',
    ])
  })

  it('permite activar un enlace del menú con Enter', async () => {
    const user = userEvent.setup()
    renderWithProviders(<Header />)

    const projects = screen.getByRole('link', { name: 'Proyectos' })
    projects.focus()
    await user.keyboard('{Enter}')

    expect(projects).toHaveAttribute('aria-current', 'page')
  })
})

// Sin hoja de estilos, display:none no se aplica: se comprueba lo que leen el
// teclado y los lectores de pantalla.
describe('Header, menú plegable', () => {
  it('empieza plegado y dice a qué panel controla', () => {
    renderWithProviders(<Header />)

    expect(menuButton()).toHaveAttribute('aria-expanded', 'false')
    expect(menuButton()).toHaveAttribute('aria-controls', 'menu-principal')
    expect(document.getElementById('menu-principal')).toBeInTheDocument()
  })

  it('se despliega al pulsarlo y la etiqueta cambia', async () => {
    const user = userEvent.setup()
    renderWithProviders(<Header />)

    await user.click(menuButton())

    expect(screen.getByRole('button', { name: 'Cerrar menú' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
  })

  it('se pliega con Escape y devuelve el foco al botón', async () => {
    const user = userEvent.setup()
    renderWithProviders(<Header />)

    await user.click(menuButton())
    await user.keyboard('{Escape}')

    expect(menuButton()).toHaveAttribute('aria-expanded', 'false')
    expect(menuButton()).toHaveFocus()
  })

  it('se pliega solo al navegar, para no tapar la página a la que llegas', async () => {
    const user = userEvent.setup()
    renderWithProviders(<Header />)

    await user.click(menuButton())
    await user.click(screen.getByRole('link', { name: 'Proyectos' }))

    expect(menuButton()).toHaveAttribute('aria-expanded', 'false')
  })
})
