import ContactDetails from '@/components/content/ContactDetails'
import Band from '@/components/layout/Band'
import PageIntro from '@/components/layout/PageIntro'
import PageMeta from '@/components/layout/PageMeta'
import { profile } from '@/data/profile'
import { useT } from '@/i18n/useT'

const ContactPage = () => {
  const t = useT()

  return (
    <>
      <PageMeta title={t('page.contact.title')} description={t('meta.contact.description')} />
      <PageIntro title={t('page.contact.title')} intro={t('contact.intro')} sprite="envelope" />

      <Band tone="surface">
        <ContactDetails profile={profile} />
      </Band>
    </>
  )
}

export default ContactPage
