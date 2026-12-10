import { useCallback, useState } from 'react'
import { readStorage, writeStorage } from '@/lib/storage'

export type Theme = 'dark' | 'light'

const isTheme = (value: unknown): value is Theme => value === 'dark' || value === 'light'

const oppositeTheme = (theme: Theme): Theme => (theme === 'dark' ? 'light' : 'dark')

const systemTheme = (): Theme =>
  window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'

/** El tema que aplicó el script de index.html; si no hay, el guardado o el del sistema. */
const currentTheme = (): Theme => {
  const applied = document.documentElement.dataset.theme
  if (isTheme(applied)) return applied
  const stored = readStorage('theme')
  return isTheme(stored) ? stored : systemTheme()
}

const applyTheme = (theme: Theme): void => {
  document.documentElement.dataset.theme = theme
  writeStorage('theme', theme)
}

interface UseTheme {
  readonly theme: Theme
  readonly toggle: () => void
}

export const useTheme = (): UseTheme => {
  const [theme, setTheme] = useState<Theme>(currentTheme)

  const toggle = useCallback(() => {
    const next = oppositeTheme(theme)
    applyTheme(next)
    setTheme(next)
  }, [theme])

  return { theme, toggle }
}
