import type { Profile } from '@/data/types'

export const profile: Profile = {
  name: 'David Cerdán',

  location: {
    es: 'Monforte del Cid, Alicante',
    en: 'Monforte del Cid, Alicante, Spain',
  },

  headline: {
    es: 'Desarrollador web',
    en: 'Web developer',
  },

  pitch: {
    es: 'Desarrollo aplicaciones web con PHP, Laravel y React. Aquí encontrarás los proyectos en los que he trabajado, cómo están hechos y qué aprendí con cada uno.',
    en: 'I build web applications with PHP, Laravel and React. Here you will find the projects I have worked on, how they are built and what I learned from each one.',
  },

  siteGuide: {
    es: 'Puedes empezar por los proyectos, ver con qué tecnologías trabajo y mi nivel real en cada una, o escribirme directamente.',
    en: 'You can start with the projects, see which technologies I use and my real level in each, or just get in touch.',
  },

  intro: {
    es: [
      'Empecé a programar de forma profesional en una empresa de logística, primero como alumno en prácticas de FP y después ya contratado. Allí conecté nuestro sistema con las APIs de las agencias de transporte, generé la documentación legal que acompaña a cada envío y monté la aplicación que usan los conductores.',
      'Antes de programar estuve siete años en logística y me formé en audiovisuales. Cambié de oficio hace dos años y de momento no me arrepiento.',
      'Trabajo sobre todo con PHP y React. Esta web está hecha con TypeScript y Tailwind, sin librerías de componentes, y con ayuda de agentes de IA.',
    ],
    en: [
      'I started programming professionally at a logistics company, first as a vocational-training intern and then on the staff. There I connected our system to the freight agencies’ APIs, generated the legal paperwork that travels with every shipment, and built the app the drivers use.',
      'Before programming I spent seven years in logistics and trained in audiovisual production. I switched trades two years ago and so far I have no regrets.',
      'I mostly work with PHP and React. This site is built with TypeScript and Tailwind, no component libraries, with help from AI agents.',
    ],
  },

  availability: {
    es: 'Busco trabajo en Alicante, Elche y alrededores. Presencial o híbrido, y el remoto también me vale.',
    en: 'Looking for work around Alicante and Elche, on site or hybrid. Remote works for me too.',
  },

  lookingFor: {
    es: ['Alicante, Elche y alrededores', 'presencial, híbrido o remoto'],
    en: ['Alicante, Elche and nearby', 'on site, hybrid or remote'],
  },

  links: [
    {
      id: 'github',
      label: 'GitHub',
      url: 'https://github.com/D4VC3R',
      external: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://linkedin.com/in/davidcerval',
      external: true,
    },
  ],

  siteRepoUrl: 'https://github.com/D4VC3R/dcerdan.es',
}
