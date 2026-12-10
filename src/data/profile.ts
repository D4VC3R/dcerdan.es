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
    es: 'Puedes empezar por los proyectos, ver con qué tecnologías trabajo o escribirme directamente.',
    en: 'You can start with the projects, see which technologies I use, or just get in touch.',
  },

  intro: {
    es: [
      'Programo desde 2024, cuando empecé el ciclo de Desarrollo de Aplicaciones Web. Desde entonces he hecho prácticas en dos empresas, en la segunda me quedé contratado, y he llevado mi proyecto final de FP hasta producción.',
      'Antes me formé en audiovisuales y pasé siete años en logística. Cambiar de oficio es la mejor decisión que podría haber tomado.',
      'Trabajo sobre todo con PHP y React. Esta web está hecha con TypeScript y Tailwind, sin librerías de componentes, y con ayuda de agentes de IA.',
    ],
    en: [
      'I have been programming since 2024, when I started my vocational diploma in web application development. Since then I have done internships at two companies, the second of which hired me, and I have taken my final project all the way to production.',
      'Before that I trained in audiovisual production and spent seven years in logistics. Switching trades is the best decision I could have made.',
      'I mostly work with PHP and React. This site is built with TypeScript and Tailwind, no component libraries, with help from AI agents.',
    ],
  },

  availability: {
    es: 'Busco trabajo en Alicante, Elche y alrededores, en presencial, híbrido o remoto.',
    en: 'Looking for work around Alicante and Elche, on site, hybrid or remote.',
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

  email: 'contacto@dcerdan.es',

  // Los PDF no están en git (public/cv/ va en .gitignore). Hay que copiarlos en public/cv/ antes
  // de compilar: si no, el despliegue, que sincroniza borrando, los quitaría del servidor.
  cv: {
    es: '/cv/david-cerdan-cv-es.pdf',
    en: '/cv/david-cerdan-cv-en.pdf',
  },

  siteRepoUrl: 'https://github.com/D4VC3R/dcerdan.es',
}
