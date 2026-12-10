import type { ReactNode } from 'react'

interface ButtonRowProps {
  readonly children: ReactNode
}

/** Botones seguidos: en columna y a todo el ancho en móvil, en fila desde 640px. */
const ButtonRow = ({ children }: ButtonRowProps) => {
  return (
    <div className="flex flex-col gap-5 sm:flex-row sm:flex-wrap sm:items-center">{children}</div>
  )
}

export default ButtonRow
