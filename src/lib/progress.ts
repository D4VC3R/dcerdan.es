/** Posición de un elemento respecto a la ventana, como la da getBoundingClientRect. */
export interface VerticalBox {
  readonly top: number
  readonly height: number
}

/**
 * Cuánto se ha leído de un elemento, de 0 a 1: 0 cuando su borde de arriba toca el
 * de la ventana y 1 cuando su borde de abajo toca el de abajo. Si cabe entero, 1.
 */
export const readingProgress = (box: VerticalBox, viewportHeight: number): number => {
  const scrollable = box.height - viewportHeight
  if (scrollable <= 0) return 1

  return Math.min(1, Math.max(0, -box.top / scrollable))
}

/** Dónde empieza un apartado respecto a la ventana. */
export interface SectionTop {
  readonly id: string
  readonly top: number
}

/** El último apartado, en orden del documento, cuyo principio ya ha pasado la línea de lectura. */
export const sectionAtLine = (sections: readonly SectionTop[], line: number): string | null => {
  let current: string | null = null
  for (const section of sections) {
    if (section.top <= line) current = section.id
  }
  return current
}
