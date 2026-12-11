import AvailabilityCard from '@/components/content/AvailabilityCard'
import CareerMap from '@/components/content/CareerMap'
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
        {/* La disponibilidad y el CV, a la derecha del texto desde 1024px; en el móvil, debajo. */}
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-12">
          <div className="flex flex-col gap-6">
            <ProfileIntro profile={profile} />
          </div>
          <AvailabilityCard profile={profile} />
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
