import type { LanguageItem } from '@/data/types'
import { useLocale } from '@/i18n/context'

interface LanguageListProps {
  readonly items: readonly LanguageItem[]
}

const LanguageList = ({ items }: LanguageListProps) => {
  const locale = useLocale()

  return (
    <ul className="flex flex-wrap gap-6">
      {items.map((language) => (
        <li key={language.id} className="flex flex-col gap-1 bg-raised px-5 py-4 pixel-border">
          <span className="font-semibold text-text">{language.name[locale]}</span>
          <span className="text-sm text-text-muted">{language.level[locale]}</span>
        </li>
      ))}
    </ul>
  )
}

export default LanguageList
