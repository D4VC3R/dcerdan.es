import PixelPanel from '@/components/ui/PixelPanel'
import type { EducationItem } from '@/data/types'
import { useLocale } from '@/i18n/context'
import { usePeriod } from '@/i18n/usePeriod'

interface EducationListProps {
  readonly items: readonly EducationItem[]
}

/** Cada estudio en una tarjeta con los años en la pestaña. */
const EducationList = ({ items }: EducationListProps) => {
  const locale = useLocale()
  const period = usePeriod()

  return (
    <ul className="grid gap-12 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-3">
      {items.map((item) => (
        <PixelPanel
          key={item.id}
          as="li"
          tone="raised"
          tab={period.years(item.from, item.to)}
          className="flex flex-col gap-2"
        >
          <h3 className="font-semibold text-text">{item.title[locale]}</h3>
          <p className="text-sm text-text-muted">{item.school}</p>
          {item.note ? <p className="text-sm text-text-muted">{item.note[locale]}</p> : null}
        </PixelPanel>
      ))}
    </ul>
  )
}

export default EducationList
