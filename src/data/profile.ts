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
    es: 'Entré en GB Grupajes como alumno en prácticas de FP y salí con un contrato. Trabajo sobre todo con PHP y React.',
    en: 'I joined GB Grupajes as a vocational-training intern and left with a contract. I mostly work with PHP and React.',
  },

  intro: {
    es: [
      'Entré en GB Grupajes como alumno en prácticas de FP y salí con un contrato. Allí me tocó conectar nuestro sistema con las APIs de las agencias de transporte, generar la documentación legal que acompaña a cada envío y montar la aplicación que usan los conductores.',
      'Antes de programar estuve siete años en logística y me formé en audiovisuales. Cambié de oficio hace dos años y de momento no me arrepiento.',
      'Trabajo sobre todo con PHP y React. Esta web la he hecho con TypeScript y Tailwind, sin librerías de componentes, para tener que entender cada pieza.',
    ],
    en: [
      'I joined GB Grupajes as a vocational-training intern and left with a contract. There I connected our system to the freight agencies’ APIs, generated the legal paperwork that travels with every shipment, and built the app the drivers use.',
      'Before programming I spent seven years in logistics and trained in audiovisual production. I switched trades two years ago and so far I have no regrets.',
      'I mostly work with PHP and React. This site is built with TypeScript and Tailwind, no component libraries, so that I had to understand every piece of it.',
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
