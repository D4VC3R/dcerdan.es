import { useId } from 'react'
import Icon from '@/components/ui/Icon'
import { useT } from '@/i18n/useT'

export interface TocEntry {
  /** Id del apartado en la página. */
  readonly id: string
  readonly title: string
}

interface CaseStudyTocProps {
  readonly entries: readonly TocEntry[]
  /** Apartado que se está leyendo, que se marca en el índice. */
  readonly activeId: string | null
}

/** Índice de apartados del caso de estudio, con el que se está leyendo marcado. */
const CaseStudyToc = ({ entries, activeId }: CaseStudyTocProps) => {
  const t = useT()
  const labelId = useId()

  return (
    <nav
      aria-labelledby={labelId}
      className="flex flex-col gap-4 border-t-4 border-border-muted pt-5"
    >
      <p id={labelId} className="font-pixel text-2xs text-text-muted uppercase">
        {t('project.toc')}
      </p>
      <ol className="flex flex-col gap-2">
        {entries.map((entry) => {
          const isActive = entry.id === activeId

          return (
            <li key={entry.id}>
              <a
                href={`#${entry.id}`}
                aria-current={isActive ? 'true' : undefined}
                className={`flex items-center gap-2 text-sm hover:text-text ${isActive ? 'font-semibold text-text' : 'text-text-muted'}`}
              >
                {isActive ? (
                  <Icon name="marker" className="shrink-0 text-accent" />
                ) : (
                  <span aria-hidden="true" className="size-4 shrink-0" />
                )}
                <span>{entry.title}</span>
              </a>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

export default CaseStudyToc
