import type { ReactNode } from 'react'
import { useAchievements } from '@/features/achievements/context'
import { AvatarContext } from '@/features/avatar/context'
import { KONAMI } from '@/features/avatar/triggers'
import { useDialogQueue } from '@/features/avatar/useDialogQueue'
import { usePageDialogs } from '@/features/avatar/usePageDialogs'
import { useKeySequence } from '@/hooks/useKeySequence'
import { useLocale } from '@/i18n/context'

interface AvatarProviderProps {
  readonly children: ReactNode
}

const AvatarProvider = ({ children }: AvatarProviderProps) => {
  const locale = useLocale()
  const avatar = useDialogQueue(locale)
  const { active, say } = avatar
  const { unlock } = useAchievements()

  usePageDialogs(say)
  useKeySequence(KONAMI, () => {
    say('easter-egg', 'konami')
    unlock('konami')
  })

  return (
    <AvatarContext value={avatar}>
      {children}
      {/* Anuncia lo que dice el avatar a los lectores de pantalla. */}
      <p className="sr-only" aria-live="polite">
        {active ? active.dialog.text[locale] : ''}
      </p>
    </AvatarContext>
  )
}

export default AvatarProvider
