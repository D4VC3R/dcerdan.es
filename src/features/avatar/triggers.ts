import { matchPath } from '@/app/routes'
import type { DialogRequest } from '@/features/avatar/dialogQueue'

/** Cuánto hay que quedarse en una página para que el avatar lo comente. */
export const PATIENCE_MS = 180000

/** Clics seguidos sobre el avatar, dentro de este margen, que activan el huevo de pascua. */
export const EGG_CLICKS = 3
export const EGG_WINDOW_MS = 1500

export const KONAMI = [
  'arrowup',
  'arrowup',
  'arrowdown',
  'arrowdown',
  'arrowleft',
  'arrowright',
  'arrowleft',
  'arrowright',
  'b',
  'a',
] as const

/** Qué comenta el avatar al llegar a cada dirección. */
export const dialogForPath = (pathname: string): DialogRequest | null => {
  const match = matchPath(pathname)
  if (!match) return null

  if (match.key === 'contact') return { trigger: 'contact' }

  if (match.key === 'project') {
    const slug = match.params.slug
    return slug ? { trigger: 'project', targetId: slug } : null
  }

  return { trigger: 'section', targetId: match.key }
}
