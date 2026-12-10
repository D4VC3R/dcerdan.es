import { ICON_PALETTE, ICON_SIZE, ICONS, type IconName } from '@/art/icons'
import PixelArt from '@/components/ui/PixelArt'

interface IconProps {
  readonly name: IconName
  readonly className?: string
}

const Icon = ({ name, className }: IconProps) => {
  return (
    <PixelArt map={ICONS[name]} palette={ICON_PALETTE} size={ICON_SIZE} className={className} />
  )
}

export default Icon
