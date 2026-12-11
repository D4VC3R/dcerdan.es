import { useMemo } from 'react'
import CaseStudySection from '@/components/content/CaseStudySection'
import CaseStudyToc from '@/components/content/CaseStudyToc'
import ProjectFacts from '@/components/content/ProjectFacts'
import Band from '@/components/layout/Band'
import type { Project, ProjectSection } from '@/data/types'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useLocale } from '@/i18n/context'

interface CaseStudyProps {
  readonly project: Project
  /** Id de la franja, que usa la barra de lectura. */
  readonly id: string
}

const anchorOf = (section: ProjectSection): string => `apartado-${section.id}`

/** Cuerpo del caso de estudio: los apartados y, a la derecha desde 1024px, la ficha y el índice. */
const CaseStudy = ({ project, id }: CaseStudyProps) => {
  const locale = useLocale()
  const anchors = useMemo(() => project.sections.map(anchorOf), [project])
  const activeId = useActiveSection(anchors)

  // Tono claro, como la primera franja de las demás páginas: el cambio de color separa el texto de
  // la cabecera.
  return (
    <Band tone="surface" id={id}>
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_18rem]">
        {/* Primero en el DOM para que en móvil la ficha y el índice vayan antes del texto.
            Desde lg la columna ocupa todo el alto del texto y solo el índice se queda fijo. */}
        <div className="flex flex-col gap-8 lg:col-start-2 lg:row-start-1">
          <ProjectFacts project={project} />
          <div className="lg:sticky lg:top-[calc(var(--header-height)+4rem)]">
            <CaseStudyToc
              entries={project.sections.map((section) => ({
                id: anchorOf(section),
                title: section.title[locale],
              }))}
              activeId={activeId}
            />
          </div>
        </div>

        <article className="flex flex-col gap-16 lg:col-start-1 lg:row-start-1">
          {project.sections.map((section) => (
            <CaseStudySection key={section.id} section={section} anchorId={anchorOf(section)} />
          ))}
        </article>
      </div>
    </Band>
  )
}

export default CaseStudy
