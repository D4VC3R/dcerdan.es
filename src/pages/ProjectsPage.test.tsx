import { screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { projects } from '@/data/projects'
import ProjectsPage from '@/pages/ProjectsPage'
import { renderWithProviders } from '@/test/render'

describe('ProjectsPage', () => {
  it('pinta una tarjeta por cada proyecto de los datos', () => {
    renderWithProviders(<ProjectsPage />, { route: '/es/proyectos' })

    expect(screen.getAllByRole('article')).toHaveLength(projects.length)
  })

  it('saca de los datos el nombre, el resumen y las tecnologías', () => {
    renderWithProviders(<ProjectsPage />, { route: '/es/proyectos' })

    for (const project of projects) {
      const card = screen.getByRole('article', { name: project.name })
      expect(within(card).getByText(project.summary.es)).toBeInTheDocument()

      for (const tag of project.tags) {
        expect(within(card).getByText(tag)).toBeInTheDocument()
      }
    }
  })

  it('enlaza cada ficha con la dirección del idioma activo', () => {
    renderWithProviders(<ProjectsPage />, { locale: 'en', route: '/en/projects' })

    for (const project of projects) {
      const card = screen.getByRole('article', { name: project.name })
      expect(
        within(card).getByRole('link', { name: `Read more about ${project.name}` }),
      ).toHaveAttribute('href', `/en/projects/${project.slug}`)
    }
  })
})
