import CareerMap from '@/components/content/CareerMap'
import CvLink from '@/components/content/CvLink'
import EducationList from '@/components/content/EducationList'
import ExperienceList from '@/components/content/ExperienceList'
import LanguageList from '@/components/content/LanguageList'
import ProfileIntro from '@/components/content/ProfileIntro'
import Band from '@/components/layout/Band'
import PageIntro from '@/components/layout/PageIntro'
import PageMeta from '@/components/layout/PageMeta'
import { career } from '@/data/career'
import { education, languages } from '@/data/education'
import { experience } from '@/data/experience'
import { profile } from '@/data/profile'
import { useT } from '@/i18n/useT'

const AboutPage = () => {
  const t = useT()

  return (
    <>
      <PageMeta title={t('page.about.title')} description={t('meta.about.description')} />
      <PageIntro title={t('page.about.title')} intro={t('about.intro')} sprite="laptop" />

      <Band tone="surface" title={t('about.profile')}>
        <div className="flex flex-col gap-6">
          <ProfileIntro profile={profile} />
          <CvLink cv={profile.cv} />
        </div>
      </Band>

      <Band tone="bg" title={t('about.journey')}>
        <CareerMap milestones={career} />
      </Band>

      <Band tone="surface" title={t('about.experience')}>
        <ExperienceList items={experience} />
      </Band>

      <Band tone="bg" title={t('about.education')}>
        <EducationList items={education} />
      </Band>

      <Band tone="surface" title={t('about.languages')}>
        <LanguageList items={languages} />
      </Band>
    </>
  )
}

export default AboutPage
