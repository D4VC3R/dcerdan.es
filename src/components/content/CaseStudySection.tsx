import type { ReactNode } from 'react'
import DialogBox from '@/components/ui/DialogBox'
import SectionHeading from '@/components/ui/SectionHeading'
import type { ProjectSection } from '@/data/types'
import { useLocale } from '@/i18n/context'
import type { Locale } from '@/i18n/locales'

interface CaseStudySectionProps {
  readonly section: ProjectSection
  /** Id del apartado, al que apunta el índice. */
  readonly anchorId: string
}

/** El cuerpo de un apartado según su forma: párrafos o cajas de diálogo. */
const renderBody = (section: ProjectSection, locale: Locale): ReactNode => {
  switch (section.kind) {
    case 'text':
      return section.body[locale].map((paragraph) => (
        <p key={paragraph} className="max-w-prose text-text">
          {paragraph}
        </p>
      ))

    case 'decisions':
      return (
        <div className="flex flex-col gap-7">
          {section.items.map((decision, index) => (
            <DialogBox
              key={decision.id}
              title={decision.title[locale]}
              next={index < section.items.length - 1}
            >
              <p>{decision.body[locale]}</p>
            </DialogBox>
          ))}
        </div>
      )

    default: {
      // Si se añade otra forma de apartado sin pintarla aquí, deja de compilar.
      const unhandled: never = section
      return unhandled
    }
  }
}

/** Un apartado del caso de estudio de un proyecto. */
const CaseStudySection = ({ section, anchorId }: CaseStudySectionProps) => {
  const locale = useLocale()

  return (
    <section
      id={anchorId}
      className="flex scroll-mt-[calc(var(--header-height)+3rem)] flex-col gap-6"
    >
      <SectionHeading>{section.title[locale]}</SectionHeading>
      {renderBody(section, locale)}
    </section>
  )
}

export default CaseStudySection
