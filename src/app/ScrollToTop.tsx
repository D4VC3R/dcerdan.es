import { useLayoutEffect, useRef } from 'react'
import { NavigationType, useLocation, useNavigationType } from 'react-router'
import { shouldScrollToTop } from '@/app/scroll'

/**
 * BrowserRouter no toca el scroll al navegar: sin esto, la página nueva se abría a la altura en
 * que se dejó la anterior. Va en el layout effect para colocarla antes de pintarla.
 */
const ScrollToTop = () => {
  const { pathname, hash } = useLocation()
  const navigationType = useNavigationType()
  const previousPathname = useRef(pathname)

  useLayoutEffect(() => {
    const from = previousPathname.current
    previousPathname.current = pathname

    // Con un ancla en la dirección manda el ancla, no la parte de arriba.
    if (hash) return
    if (!shouldScrollToTop(from, pathname, navigationType === NavigationType.Pop)) return

    // instant: un salto de página no se anima, aunque algún día se ponga scroll-behavior: smooth.
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash, navigationType])

  return null
}

export default ScrollToTop
