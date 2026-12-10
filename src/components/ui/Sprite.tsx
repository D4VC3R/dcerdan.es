import { SPRITE_PALETTE, SPRITE_SIZE, SPRITES, type SpriteName } from '@/art/sprites'
import PixelArt from '@/components/ui/PixelArt'

interface SpriteProps {
  readonly name: SpriteName
  /** Escala entera, para que cada píxel del dibujo ocupe un número exacto de píxeles de pantalla. */
  readonly scale: 1 | 2 | 3 | 4 | 6 | 8 | 10
  readonly className?: string
}

/** Una ilustración de art/sprites.ts. */
const Sprite = ({ name, scale, className }: SpriteProps) => {
  return (
    <PixelArt
      map={SPRITES[name]}
      palette={SPRITE_PALETTE}
      size={SPRITE_SIZE * scale}
      className={className}
    />
  )
}

export default Sprite
