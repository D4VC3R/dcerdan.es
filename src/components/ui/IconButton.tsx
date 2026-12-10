import type { ComponentPropsWithRef } from 'react'
import type { IconName } from '@/art/icons'
import Icon from '@/components/ui/Icon'
import { useSound } from '@/features/sound/context'

type ButtonProps = Omit<
  ComponentPropsWithRef<'button'>,
  'children' | 'type' | 'title' | 'aria-label' | 'onMouseEnter'
>

interface IconButtonProps extends ButtonProps {
  readonly icon: IconName
  /** Nombre accesible del botón; también sale como ayuda al pasar el ratón. */
  readonly label: string
}

const IconButton = ({ icon, label, className = '', ...buttonProps }: IconButtonProps) => {
  const { play } = useSound()

  return (
    <button
      {...buttonProps}
      type="button"
      aria-label={label}
      title={label}
      onMouseEnter={() => {
        play('hover')
      }}
      className={`flex size-10 shrink-0 pixel-press items-center justify-center bg-raised text-text pixel-bevel pixel-border hover:text-accent-text ${className}`}
    >
      <Icon name={icon} />
    </button>
  )
}

export default IconButton
