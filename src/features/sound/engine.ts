import { SOUND_RECIPES, type SoundName } from '@/features/sound/recipes'

/** Toca una receta: un oscilador por nota, con una envolvente que lo apaga solo. */
export const playRecipe = (context: AudioContext, name: SoundName): void => {
  const recipe = SOUND_RECIPES[name]

  // Si la pestaña estaba en segundo plano, el contexto llega suspendido.
  if (context.state === 'suspended') void context.resume()

  const seconds = recipe.step / 1000

  recipe.notes.forEach((frequency, index) => {
    const startsAt = context.currentTime + index * seconds
    const endsAt = startsAt + seconds

    const oscillator = context.createOscillator()
    const envelope = context.createGain()

    oscillator.type = recipe.type
    oscillator.frequency.setValueAtTime(frequency, startsAt)

    // La caída exponencial evita el chasquido de cortar la onda en seco.
    envelope.gain.setValueAtTime(recipe.gain, startsAt)
    envelope.gain.exponentialRampToValueAtTime(0.0001, endsAt)

    oscillator.connect(envelope)
    envelope.connect(context.destination)
    oscillator.start(startsAt)
    oscillator.stop(endsAt)
  })
}
