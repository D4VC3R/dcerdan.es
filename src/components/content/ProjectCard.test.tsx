import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import ProjectCard from '@/components/content/ProjectCard'
import type { Project } from '@/data/types'
import { renderWithProviders } from '@/test/render'

const baseProject: Project = {
  slug: 'ejemplo',
  name: 'Ejemplo',
  year: 2026,
  kind: { es: 'Proyecto personal', en: 'Personal project' },
  featured: false,
  tags: ['Laravel'],
  summary: { es: 'Un resumen.', en: 'A summary.' },
  stackGroups: [],
  sections: [],
}

describe('ProjectCard', () => {
  it('no enlaza la demo mientras el proyecto no la tenga desplegada', () => {
    renderWithProviders(<ProjectCard project={baseProject} />)

    expect(screen.queryByRole('link', { name: /demo/i })).not.toBeInTheDocument()
  })

  it('enlaza la demo y el código cuando los hay', () => {
    renderWithProviders(
      <ProjectCard
        project={{
          ...baseProject,
          demoUrl: 'https://kudos.dcerdan.es',
          codeUrl: 'https://github.com/D4VC3R/kudos',
        }}
      />,
    )

    expect(screen.getByRole('link', { name: /demo/i })).toHaveAttribute(
      'href',
      'https://kudos.dcerdan.es',
    )
    expect(screen.getByRole('link', { name: /código/i })).toHaveAttribute(
      'href',
      'https://github.com/D4VC3R/kudos',
    )
  })

  it('avisa de que los enlaces externos abren en otra pestaña', () => {
    renderWithProviders(
      <ProjectCard project={{ ...baseProject, demoUrl: 'https://kudos.dcerdan.es' }} />,
    )

    const demo = screen.getByRole('link', { name: /demo/i })
    expect(demo).toHaveAttribute('target', '_blank')
    expect(demo).toHaveAttribute('rel', expect.stringContaining('noopener'))
    expect(demo).toHaveAccessibleName(/pestaña nueva/i)
  })

  it('destaca la nota solo cuando el proyecto está calificado', () => {
    const { unmount } = renderWithProviders(<ProjectCard project={baseProject} />)
    expect(screen.queryByText(/^Nota/)).not.toBeInTheDocument()
    unmount()

    renderWithProviders(<ProjectCard project={{ ...baseProject, grade: 8 }} />)
    expect(screen.getByText('Nota 8')).toBeInTheDocument()
  })

  it('sin captura enseña el hueco pendiente en lugar de una imagen', () => {
    renderWithProviders(<ProjectCard project={baseProject} />)

    expect(screen.getByText('Captura pendiente')).toBeInTheDocument()
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
  })
})
