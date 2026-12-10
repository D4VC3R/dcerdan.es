export type SoundName = 'hover' | 'bubble' | 'toggle' | 'achievement'

export interface SoundRecipe {
  /** Cuadrada para el timbre de consola de 8 bits; triangular suena más suave. */
  readonly type: OscillatorType
  /** Frecuencias en hercios, una detrás de otra. */
  readonly notes: readonly number[]
  /** Duración de cada nota, en milisegundos. */
  readonly step: number
  /** Volumen de pico, de 0 a 1. */
  readonly gain: number
}

export const SOUND_RECIPES: Record<SoundName, SoundRecipe> = {
  hover: { type: 'square', notes: [880], step: 35, gain: 0.03 },
  bubble: { type: 'square', notes: [523, 698], step: 45, gain: 0.04 },
  toggle: { type: 'triangle', notes: [440, 330], step: 65, gain: 0.05 },
  // Arpegio de do mayor, el aviso de logro.
  achievement: { type: 'square', notes: [523, 659, 784, 1047], step: 70, gain: 0.05 },
}
