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
    note: { es: 'Nota media de 8,8.', en: 'Average grade 8.8 out of 10.' },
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
      es: 'Curso de Agente Digitalizador',
      en: 'Digital Transformation Agent course',
    },
    school: 'FEMPA',
    from: 2023,
    to: 2023,
    note: {
      es: 'ERP, análisis de datos con Power BI, IA generativa y herramientas de negocio como los KPI o el buyer persona.',
      en: 'ERP systems, data analysis with Power BI, generative AI and business tools such as KPIs and buyer personas.',
    },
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
