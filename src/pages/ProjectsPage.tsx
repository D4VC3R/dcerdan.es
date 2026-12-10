import ProjectList from '@/components/content/ProjectList'
import Band from '@/components/layout/Band'
import PageIntro from '@/components/layout/PageIntro'
import PageMeta from '@/components/layout/PageMeta'
import { projects } from '@/data/projects'
import { useT } from '@/i18n/useT'

const ProjectsPage = () => {
  const t = useT()

  return (
    <>
      <PageMeta title={t('page.projects.title')} description={t('meta.projects.description')} />
      <PageIntro title={t('page.projects.title')} intro={t('projects.intro')} sprite="cartridge" />

      <Band tone="surface">
        <ProjectList projects={projects} />
      </Band>
    </>
  )
}

export default ProjectsPage
