import type { Milestone } from '@/data/types'

export const career: readonly Milestone[] = [
  {
    id: 'audiovisuales',
    illustration: 'clapper',
    status: 'done',
    when: { es: '2012–2014', en: '2012–2014' },
    title: { es: 'Audiovisuales', en: 'Audiovisual production' },
    detail: {
      es: 'FP de Realización de Audiovisuales en el IES Luis García Berlanga.',
      en: 'Vocational diploma in audiovisual production at IES Luis García Berlanga.',
    },
  },
  {
    id: 'logistica',
    illustration: 'truck',
    status: 'done',
    when: { es: '7 años', en: '7 years' },
    title: { es: 'Logística', en: 'Logistics' },
    detail: {
      es: 'Siete años en logística antes de cambiar de oficio.',
      en: 'Seven years in logistics before switching trades.',
    },
  },
  {
    id: 'daw',
    illustration: 'cap',
    status: 'done',
    when: { es: '2024–2026', en: '2024–2026' },
    title: { es: 'DAW', en: 'Web development' },
    detail: {
      es: 'FP de Desarrollo de Aplicaciones Web. Nota media de 8,8.',
      en: 'Vocational diploma in web application development. Average grade 8.8 out of 10.',
    },
  },
  {
    id: 'sweet-code-chef',
    illustration: 'laptop',
    status: 'done',
    when: { es: '2025', en: '2025' },
    title: { es: 'Sweet Code Chef', en: 'Sweet Code Chef' },
    detail: {
      es: 'Prácticas de desarrollo web con WordPress y PHP, en remoto.',
      en: 'Remote web development internship with WordPress and PHP.',
    },
  },
  {
    id: 'gb-grupajes',
    illustration: 'monitor',
    status: 'latest',
    when: { es: '2026', en: '2026' },
    title: { es: 'GB Grupajes', en: 'GB Grupajes' },
    detail: {
      es: 'Mi primer empleo como desarrollador, después de las prácticas.',
      en: 'My first job as a developer, after the internship.',
    },
  },
  {
    id: 'siguiente',
    illustration: 'flag',
    status: 'next',
    when: { es: 'Siguiente', en: 'Next' },
    title: { es: 'Tu equipo', en: 'Your team' },
    detail: {
      es: 'Alicante, Elche y alrededores. Presencial, híbrido o remoto.',
      en: 'Alicante, Elche and nearby. On site, hybrid or remote.',
    },
  },
]
