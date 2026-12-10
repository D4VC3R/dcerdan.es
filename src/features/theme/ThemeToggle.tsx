import IconButton from '@/components/ui/IconButton'
import { useAchievements } from '@/features/achievements/context'
import { useTheme } from '@/features/theme/useTheme'
import { useT } from '@/i18n/useT'

const ThemeToggle = () => {
  const t = useT()
  const { theme, toggle } = useTheme()
  const { unlock } = useAchievements()

  const onClick = (): void => {
    toggle()
    unlock('theme')
  }

  // La etiqueta dice a qué tema cambia, no el actual.
  const label = theme === 'dark' ? t('theme.toLight') : t('theme.toDark')

  return <IconButton icon={theme === 'dark' ? 'sun' : 'moon'} label={label} onClick={onClick} />
}

export default ThemeToggle
