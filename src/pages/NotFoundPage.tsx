import GameOverScreen from '@/components/content/GameOverScreen'
import PageMeta from '@/components/layout/PageMeta'
import { useT } from '@/i18n/useT'

const NotFoundPage = () => {
  const t = useT()

  return (
    <>
      <PageMeta title={t('notFound.title')} description={t('meta.notFound.description')} noIndex />
      <GameOverScreen />
    </>
  )
}

export default NotFoundPage
