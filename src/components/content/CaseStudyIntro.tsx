import { buildPath } from '@/app/routes'
import Band from '@/components/layout/Band'
import PageHeading from '@/components/ui/PageHeading'
import TagList from '@/components/ui/TagList'
import TextLink from '@/components/ui/TextLink'
import type { Project } from '@/data/types'
import { useLocale } from '@/i18n/context'
import { useT } from '@/i18n/useT'

interface CaseStudyIntroProps {
  readonly project: Project
}

/** Cabecera del caso de estudio: vuelta a Proyectos, año y tipo, nombre, resumen y tecnologías. */
const CaseStudyIntro = ({ project }: CaseStudyIntroProps) => {
  const locale = useLocale()
  const t = useT()

  const grade = project.grade === undefined ? [] : [t('project.grade', { grade: project.grade })]

  return (
    <Band tone="bg" dots edge={false} spacing="intro">
      <div className="flex flex-col gap-6">
        <TextLink to={buildPath('projects', locale)} direction="back">
          {t('project.back')}
        </TextLink>
        <div className="flex flex-col gap-4">
          <p className="font-pixel text-2xs text-text-muted uppercase">
            {project.year} · {project.kind[locale]}
          </p>
          <PageHeading>{project.name}</PageHeading>
        </div>
        <p className="max-w-prose text-lg text-text">{project.summary[locale]}</p>
        <TagList items={project.tags} highlights={grade} />
      </div>
    </Band>
  )
}

export default CaseStudyIntro
