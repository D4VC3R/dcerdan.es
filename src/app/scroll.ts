import { matchPath } from '@/app/routes'

const sameParams = (a: Readonly<Record<string, string>>, b: Readonly<Record<string, string>>) => {
  const keys = Object.keys(a)
  return keys.length === Object.keys(b).length && keys.every((key) => a[key] === b[key])
}

/** Si la nueva dirección es la misma página en otro idioma. */
const isLocaleSwitch = (from: string, to: string): boolean => {
  const before = matchPath(from)
  const after = matchPath(to)
  if (!before || !after) return false

  return (
    before.key === after.key &&
    before.locale !== after.locale &&
    sameParams(before.params, after.params)
  )
}

/**
 * Si al navegar de una dirección a otra hay que volver arriba. Solo cuando un enlace o una redirección
 * abre otra página: atrás y adelante los deja al navegador, que repone la posición que había, y
 * cambiar de idioma enseña la misma página, así que se queda donde estaba.
 */
export const shouldScrollToTop = (from: string, to: string, isBackOrForward: boolean): boolean => {
  if (isBackOrForward || from === to) return false
  return !isLocaleSwitch(from, to)
}
