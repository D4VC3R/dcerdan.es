import IconButton from '@/components/ui/IconButton'
import { useAchievements } from '@/features/achievements/context'
import { useSound } from '@/features/sound/context'
import { useT } from '@/i18n/useT'

const SoundToggle = () => {
  const t = useT()
  const { enabled, toggle } = useSound()
  const { unlock } = useAchievements()

  const onClick = (): void => {
    if (!enabled) unlock('sound')
    toggle()
  }

  // La etiqueta dice qué va a pasar al pulsar, no en qué estado está.
  const label = enabled ? t('sound.off') : t('sound.on')

  return (
    <IconButton
      icon={enabled ? 'sound-on' : 'sound-off'}
      label={label}
      aria-pressed={enabled}
      onClick={onClick}
    />
  )
}

export default SoundToggle
