import ActionLink from '@/components/ui/ActionLink'
import type { Profile } from '@/data/types'
import { useLocale } from '@/i18n/context'
import { useT } from '@/i18n/useT'

interface CvLinkProps {
  readonly cv: Profile['cv']
}

const CvLink = ({ cv }: CvLinkProps) => {
  const locale = useLocale()
  const t = useT()

  if (!cv) return null

  return (
    <div>
      <ActionLink to={cv[locale]} icon="download" external>
        {t('about.cv')}
      </ActionLink>
    </div>
  )
}

export default CvLink
