import ActionLink from '@/components/ui/ActionLink'
import ButtonRow from '@/components/ui/ButtonRow'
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
    // En una fila de botones, para que en el móvil ocupe todo el ancho como los demás.
    <ButtonRow>
      <ActionLink to={cv[locale]} icon="download" download>
        {t('about.cv')}
      </ActionLink>
    </ButtonRow>
  )
}

export default CvLink
