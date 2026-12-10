import type { Achievement } from '@/data/types'

export const achievements: readonly Achievement[] = [
  {
    id: 'tourist',
    title: { es: 'Turista', en: 'Tourist' },
    hint: { es: 'Visitar todas las secciones', en: 'Visit every section' },
  },
  {
    id: 'polyglot',
    title: { es: 'Políglota', en: 'Polyglot' },
    hint: { es: 'Cambiar de idioma', en: 'Switch language' },
  },
  {
    id: 'reader',
    title: { es: 'Lectura completa', en: 'Read to the end' },
    hint: { es: 'Leer un caso de estudio entero', en: 'Read a whole case study' },
  },
  {
    id: 'theme',
    title: { es: 'Luces', en: 'Lights' },
    hint: { es: 'Cambiar el tema', en: 'Switch the theme' },
  },
  {
    id: 'sound',
    title: { es: 'Con sonido', en: 'Sound on' },
    hint: { es: 'Activar el sonido', en: 'Turn the sound on' },
  },
  {
    id: 'insistent',
    secret: true,
    title: { es: 'Insistente', en: 'Persistent' },
    hint: {
      es: 'Tres clics seguidos al avatar',
      en: 'Click the avatar three times in a row',
    },
  },
  {
    id: 'konami',
    secret: true,
    title: { es: 'Código secreto', en: 'Secret code' },
    hint: { es: 'Ya sabes cuál', en: 'You know the one' },
  },
  {
    id: 'contact',
    title: { es: 'Saludo', en: 'Hello there' },
    hint: {
      es: 'Abrir uno de mis enlaces de contacto',
      en: 'Open one of my contact links',
    },
  },
]
