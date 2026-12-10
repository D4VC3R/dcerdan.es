import CrtMonitor from '@/components/ui/CrtMonitor'
import Terminal from '@/components/ui/Terminal'
import type { Profile, StackItem } from '@/data/types'
import { useLocale } from '@/i18n/context'
import { useT } from '@/i18n/useT'

interface QuickFactsProps {
  readonly profile: Profile
  readonly solidStack: readonly StackItem[]
}

/** Ficha rápida de la portada: quién es, dónde vive, qué busca y su stack sólido, en la terminal de un monitor. */
const QuickFacts = ({ profile, solidStack }: QuickFactsProps) => {
  const locale = useLocale()
  const t = useT()

  return (
    <CrtMonitor label={t('hero.factsLabel')}>
      <Terminal
        entries={[
          {
            command: t('terminal.whoami'),
            output: [`${profile.name} · ${profile.headline[locale]}`],
          },
          { command: t('terminal.location'), output: [profile.location[locale]] },
          { command: t('terminal.lookingFor'), output: profile.lookingFor[locale] },
          {
            command: t('terminal.stack'),
            output: [solidStack.map((item) => item.name).join(' · ')],
          },
        ]}
      />
    </CrtMonitor>
  )
}

export default QuickFacts
