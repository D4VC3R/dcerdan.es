import { useId } from 'react'
import ProjectLinks from '@/components/content/ProjectLinks'
import ButtonRow from '@/components/ui/ButtonRow'
import PixelPanel from '@/components/ui/PixelPanel'
import type { Project } from '@/data/types'
import { useLocale } from '@/i18n/context'
import { useT } from '@/i18n/useT'

interface ProjectFactsProps {
  readonly project: Project
}

interface Fact {
  readonly id: string
  readonly term: string
  readonly detail: string
}

/** Ficha técnica: el resumen del proyecto para quien no va a leer el caso entero. */
const ProjectFacts = ({ project }: ProjectFactsProps) => {
  const locale = useLocale()
  const t = useT()
  const headingId = useId()
  const list = new Intl.ListFormat(locale, { type: 'conjunction' })

  const facts: readonly Fact[] = [
    { id: 'year', term: t('project.year'), detail: String(project.year) },
    { id: 'kind', term: t('project.kind'), detail: project.kind[locale] },
    ...(project.grade === undefined
      ? []
      : [
          {
            id: 'grade',
            term: t('project.gradeLabel'),
            detail: t('project.gradeValue', { grade: project.grade }),
          },
        ]),
    ...project.stackGroups.map((group) => ({
      id: group.id,
      term: t(`project.stack.${group.id}`),
      detail: list.format(group.items),
    })),
  ]

  return (
    <PixelPanel
      as="aside"
      labelledBy={headingId}
      tab={<h2 id={headingId}>{t('project.facts')}</h2>}
      className="flex flex-col gap-6"
    >
      <dl className="flex flex-col gap-4">
        {facts.map((fact) => (
          <div key={fact.id} className="flex flex-col gap-1">
            <dt className="font-pixel text-2xs text-text-muted uppercase">{fact.term}</dt>
            <dd className="text-sm text-text">{fact.detail}</dd>
          </div>
        ))}
      </dl>

      {project.demoUrl || project.codeUrl ? (
        <ButtonRow>
          <ProjectLinks project={project} demoVariant="primary" />
        </ButtonRow>
      ) : null}

      {project.demoUrl ? null : (
        <p className="text-sm text-text-muted">{t('project.demoPending')}</p>
      )}
    </PixelPanel>
  )
}

export default ProjectFacts
