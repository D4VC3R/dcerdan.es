import { buildPath } from '@/app/routes'
import ContactBand from '@/components/content/ContactBand'
import HomeHero from '@/components/content/HomeHero'
import ProjectCard from '@/components/content/ProjectCard'
import StackInventory from '@/components/content/StackInventory'
import Band from '@/components/layout/Band'
import PageMeta from '@/components/layout/PageMeta'
import TextLink from '@/components/ui/TextLink'
import { profile } from '@/data/profile'
import { featuredProject } from '@/data/projects'
import { stackByLevel } from '@/data/stack'
import { useLocale } from '@/i18n/context'
import { useT } from '@/i18n/useT'

const HomePage = () => {
  const locale = useLocale()
  const t = useT()
  const solidStack = stackByLevel('solid')

  return (
    <>
      <PageMeta title={t('meta.home.title')} description={t('meta.home.description')} />

      <HomeHero profile={profile} featured={featuredProject} solidStack={solidStack} />

      <Band tone="surface" title={t('home.featured')}>
        <ProjectCard project={featuredProject} headingLevel={3} />
        <TextLink to={buildPath('projects', locale)}>{t('home.allProjects')}</TextLink>
      </Band>

      <Band tone="bg" title={t('home.stack')} intro={t('home.stackIntro')}>
        <StackInventory items={solidStack} />
        <TextLink to={buildPath('stack', locale)}>{t('home.allStack')}</TextLink>
      </Band>

      <ContactBand profile={profile} />
    </>
  )
}

export default HomePage
