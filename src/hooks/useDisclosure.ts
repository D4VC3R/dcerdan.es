import { useCallback, useEffect, useRef, useState, type RefObject } from 'react'
import { useLocation } from 'react-router'

interface Disclosure {
  readonly isOpen: boolean
  readonly toggle: () => void
  /** Para el botón que abre y cierra: recupera el foco al cerrar con Escape. */
  readonly triggerRef: RefObject<HTMLButtonElement | null>
}

/** Un panel desplegable que se cierra con Escape y al cambiar de página. */
export const useDisclosure = (): Disclosure => {
  const { pathname } = useLocation()
  const [isOpen, setIsOpen] = useState(false)
  const [lastPath, setLastPath] = useState(pathname)
  const triggerRef = useRef<HTMLButtonElement>(null)

  if (pathname !== lastPath) {
    setLastPath(pathname)
    setIsOpen(false)
  }

  useEffect(() => {
    if (!isOpen) return

    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key !== 'Escape') return
      setIsOpen(false)
      triggerRef.current?.focus()
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen])

  const toggle = useCallback(() => {
    setIsOpen((open) => !open)
  }, [])

  return { isOpen, toggle, triggerRef }
}
