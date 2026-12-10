import ActionLink from '@/components/ui/ActionLink'
import type { Project } from '@/data/types'
import { useT } from '@/i18n/useT'

interface ProjectLinksProps {
  readonly project: Project
  readonly demoVariant?: 'primary' | 'secondary'
}

/** Enlaces a la demo y al código; cada uno solo si el proyecto lo tiene. */
const ProjectLinks = ({ project, demoVariant = 'secondary' }: ProjectLinksProps) => {
  const t = useT()

  return (
    <>
      {project.demoUrl ? (
        <ActionLink to={project.demoUrl} external icon="external" variant={demoVariant}>
          {t('project.demo')}
        </ActionLink>
      ) : null}

      {project.codeUrl ? (
        <ActionLink to={project.codeUrl} external icon="external">
          {t('project.code')}
        </ActionLink>
      ) : null}
    </>
  )
}

export default ProjectLinks
