import { useParams } from 'react-router'
import CaseStudy from '@/components/content/CaseStudy'
import CaseStudyIntro from '@/components/content/CaseStudyIntro'
import ReadingBar from '@/components/content/ReadingBar'
import PageMeta from '@/components/layout/PageMeta'
import { findProject } from '@/data/projects'
import { useLocale } from '@/i18n/context'
import NotFoundPage from '@/pages/NotFoundPage'

const CASE_STUDY_ID = 'caso'

const ProjectPage = () => {
  const locale = useLocale()
  const { slug } = useParams()

  const project = slug ? findProject(slug) : undefined

  // Un slug inventado enseña el 404 en lugar de una ficha vacía.
  if (!project) return <NotFoundPage />

  return (
    <>
      <PageMeta title={project.name} description={project.summary[locale]} />
      <ReadingBar targetId={CASE_STUDY_ID} />
      <CaseStudyIntro project={project} />
      <CaseStudy project={project} id={CASE_STUDY_ID} />
    </>
  )
}

export default ProjectPage
