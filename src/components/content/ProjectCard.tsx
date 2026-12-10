import { buildPath } from '@/app/routes'
import ProjectLinks from '@/components/content/ProjectLinks'
import ActionLink from '@/components/ui/ActionLink'
import BrowserFrame from '@/components/ui/BrowserFrame'
import ButtonRow from '@/components/ui/ButtonRow'
import CardHeading from '@/components/ui/CardHeading'
import PixelPanel from '@/components/ui/PixelPanel'
import TagList from '@/components/ui/TagList'
import type { Project } from '@/data/types'
import { useAvatar } from '@/features/avatar/context'
import { useLocale } from '@/i18n/context'
import { useT } from '@/i18n/useT'

interface ProjectCardProps {
  readonly project: Project
  readonly headingLevel?: 2 | 3
}

/** La barra del marco enseña el dominio de la demo o, sin demo, el nombre del proyecto. */
const frameLabel = (project: Project): string =>
  project.demoUrl ? new URL(project.demoUrl).host : project.name

/** Tarjeta de un proyecto como un cartucho: captura a un lado y etiqueta con los datos al otro. */
const ProjectCard = ({ project, headingLevel = 2 }: ProjectCardProps) => {
  const locale = useLocale()
  const t = useT()
  const { say } = useAvatar()

  const headingId = `proyecto-${project.slug}`
  const grade = project.grade === undefined ? [] : [t('project.grade', { grade: project.grade })]
  // También con el foco, para quien navega con teclado.
  const mention = (): void => {
    say('project', project.slug)
  }

  return (
    <PixelPanel
      as="article"
      tone="raised"
      lift
      labelledBy={headingId}
      onMouseEnter={mention}
      onFocus={mention}
      className="grid items-start gap-8 lg:grid-cols-[27rem_minmax(0,1fr)]"
    >
      <BrowserFrame
        label={frameLabel(project)}
        image={
          project.screenshot
            ? { src: project.screenshot.src, alt: project.screenshot.alt[locale] }
            : undefined
        }
        pendingText={t('project.shotPending')}
      />

      <div className="flex flex-col gap-5">
        <div aria-hidden="true" className="h-5 cartridge-stripes" />
        <p className="font-pixel text-2xs text-text-muted uppercase">
          {project.year} · {project.kind[locale]}
        </p>
        <CardHeading level={headingLevel} id={headingId} size="large">
          {project.name}
        </CardHeading>
        <p className="max-w-prose text-text">{project.summary[locale]}</p>
        <TagList items={project.tags} highlights={grade} />
        <ButtonRow>
          <ActionLink
            to={buildPath('project', locale, { slug: project.slug })}
            variant="primary"
            icon="arrow-right"
          >
            {t('project.read')}
          </ActionLink>
          <ProjectLinks project={project} />
        </ButtonRow>
      </div>

      <div aria-hidden="true" className="h-2 grip-ridges lg:col-span-2" />
    </PixelPanel>
  )
}

export default ProjectCard
