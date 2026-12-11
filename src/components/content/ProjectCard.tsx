import { buildPath } from '@/app/routes'
import ProjectLinks from '@/components/content/ProjectLinks'
import ScreenshotGallery from '@/components/content/ScreenshotGallery'
import ActionLink from '@/components/ui/ActionLink'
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

/** Tarjeta de un proyecto como un cartucho: capturas a un lado y etiqueta con los datos al otro. */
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
      className="grid items-start gap-8 lg:grid-cols-[27rem_minmax(0,1fr)] lg:items-stretch"
    >
      <ScreenshotGallery
        name={project.name}
        label={frameLabel(project)}
        screenshots={project.screenshots ?? []}
      />

      <div className="flex flex-col gap-5">
        <div aria-hidden="true" className="h-5 cartridge-stripes" />
        <p className="font-pixel text-2xs text-text-muted uppercase">
          {project.year} · {project.kind[locale]}
        </p>
        {/* El botón principal va en la línea del nombre: así los de la demo y el código caben en una
            fila y la columna acaba a la altura de la galería. En el móvil baja a todo el ancho. */}
        <div className="flex flex-col gap-5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <CardHeading level={headingLevel} id={headingId} size="large">
            {project.name}
          </CardHeading>
          <ActionLink
            to={buildPath('project', locale, { slug: project.slug })}
            variant="primary"
            icon="arrow-right"
            size="small"
          >
            {/* Fuera de la tarjeta, "Leer más" no dice de qué: el lector de pantalla oye la frase entera,
                que empieza por el texto visible, en un solo trozo para que no se pierda el espacio. */}
            <span aria-hidden="true">{t('project.readMore')}</span>
            <span className="sr-only">{t('project.readMoreAbout', { name: project.name })}</span>
          </ActionLink>
        </div>
        <p className="max-w-prose text-text">{project.summary[locale]}</p>
        <TagList items={project.tags} highlights={grade} />
        {/* Abajo del todo, a la altura de las miniaturas de la galería. */}
        {project.demoUrl || project.codeUrl ? (
          <div className="lg:mt-auto">
            <ButtonRow>
              <ProjectLinks project={project} />
            </ButtonRow>
          </div>
        ) : null}
      </div>

      <div aria-hidden="true" className="h-2 grip-ridges lg:col-span-2" />
    </PixelPanel>
  )
}

export default ProjectCard
