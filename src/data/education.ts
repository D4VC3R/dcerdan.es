import type { EducationItem, LanguageItem } from '@/data/types'

export const education: readonly EducationItem[] = [
  {
    id: 'daw',
    title: {
      es: 'FP Superior de Desarrollo de Aplicaciones Web',
      en: 'Higher Vocational Diploma in Web Application Development',
    },
    school: 'IES Poeta Paco Mollà',
    from: 2024,
    to: 2026,
    note: { es: 'Nota media de 8,8.', en: 'Grade average 8.8 out of 10.' },
  },
  {
    id: 'audiovisuales',
    title: {
      es: 'FP Superior de Realización de Audiovisuales',
      en: 'Higher Vocational Diploma in Audiovisual Production',
    },
    school: 'IES Luis García Berlanga',
    from: 2012,
    to: 2014,
  },
  {
    id: 'fempa',
    title: {
      es: 'Cursos de Agentes del Cambio y Big Data',
      en: 'Courses in Change Agents and Big Data',
    },
    school: 'FEMPA',
    from: 2023,
    to: 2023,
  },
]

export const languages: readonly LanguageItem[] = [
  {
    id: 'es',
    name: { es: 'Español', en: 'Spanish' },
    level: { es: 'Nativo', en: 'Native' },
  },
  {
    id: 'va',
    name: { es: 'Valenciano', en: 'Valencian' },
    level: { es: 'Nativo', en: 'Native' },
  },
  {
    id: 'en',
    name: { es: 'Inglés', en: 'English' },
    level: { es: 'B2, Cambridge 2023', en: 'B2, Cambridge 2023' },
  },
]
