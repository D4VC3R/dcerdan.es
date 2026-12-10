import type { StackItem, StackLevel } from '@/data/types'

export const STACK_LEVELS: readonly StackLevel[] = ['solid', 'using', 'learning', 'tools']

export const stack: readonly StackItem[] = [
  {
    id: 'react',
    name: 'React',
    monogram: 'RE',
    level: 'solid',
    note: {
      es: 'Con lo que más he trabajado: el frontend de Kudos y aplicaciones internas en el trabajo.',
      en: 'What I have used most: the Kudos front end and internal apps at work.',
    },
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    monogram: 'JS',
    level: 'solid',
    note: {
      es: 'El lenguaje en el que empecé y en el que sigo escribiendo casi todo el frontend.',
      en: 'The language I started with and still write most of my front end in.',
    },
  },
  {
    id: 'html',
    name: 'HTML',
    monogram: '</>',
    level: 'solid',
    note: {
      es: 'Marcado semántico. Me importa que un lector de pantalla entienda la página.',
      en: 'Semantic markup. I care that a screen reader can make sense of the page.',
    },
  },
  {
    id: 'css',
    name: 'CSS',
    monogram: '{}',
    level: 'solid',
    note: {
      es: 'Flexbox y grid sin librerías. Esta web es un ejemplo de hasta dónde llego.',
      en: 'Flexbox and grid without libraries. This site shows how far that goes.',
    },
  },
  {
    id: 'php',
    name: 'PHP',
    monogram: 'PHP',
    level: 'solid',
    note: {
      es: 'Lo he usado a diario en el trabajo, tanto en código heredado como en Laravel.',
      en: 'Daily at work, both in legacy code and in Laravel.',
    },
  },
  {
    id: 'mysql',
    name: 'SQL y MySQL',
    monogram: 'SQL',
    level: 'solid',
    note: {
      es: 'Consultas, relaciones e índices. Donde más he aprendido es arreglando consultas lentas.',
      en: 'Queries, relations and indexes. I learned most of it fixing slow queries.',
    },
  },

  {
    id: 'laravel',
    name: 'Laravel',
    monogram: 'LV',
    level: 'using',
    note: {
      es: 'Todo el backend de Kudos y parte de lo que toco en el trabajo.',
      en: 'The whole Kudos back end, and part of what I touch at work.',
    },
  },
  {
    id: 'tailwind',
    name: 'Tailwind',
    monogram: 'TW',
    level: 'using',
    note: {
      es: 'Lo prefiero al CSS suelto cuando hay muchos componentes que mantener coherentes.',
      en: 'I prefer it to plain CSS when many components have to stay consistent.',
    },
  },
  {
    id: 'docker',
    name: 'Docker',
    monogram: 'DKR',
    level: 'using',
    note: {
      es: 'Levanto los entornos de desarrollo con Compose. De producción sé bastante menos.',
      en: 'I set up development environments with Compose. I know a lot less about production.',
    },
  },
  {
    id: 'git',
    name: 'Git',
    monogram: 'GIT',
    level: 'using',
    note: {
      es: 'Ramas, rebase y resolver conflictos sin ponerme nervioso.',
      en: 'Branches, rebase, and resolving conflicts without panicking.',
    },
  },
  {
    id: 'node',
    name: 'Node.js',
    monogram: 'NJS',
    level: 'using',
    note: {
      es: 'Sobre todo para herramientas: Vite, scripts de build y algún servidor pequeño.',
      en: 'Mostly for tooling: Vite, build scripts and the occasional small server.',
    },
  },

  {
    id: 'typescript',
    name: 'TypeScript',
    monogram: 'TS',
    level: 'learning',
    note: {
      es: 'Esta web está en modo estricto. Con los genéricos todavía tengo que pararme a pensar.',
      en: 'This site runs in strict mode. Generics still make me stop and think.',
    },
  },
  {
    id: 'testing',
    name: 'Testing',
    monogram: 'TST',
    level: 'learning',
    note: {
      es: 'Tests Feature en Laravel y Vitest aquí. Me falta soltura con los dobles de prueba.',
      en: 'Feature tests in Laravel and Vitest here. I am still clumsy with test doubles.',
    },
  },

  {
    id: 'vite',
    name: 'Vite',
    monogram: 'VT',
    level: 'tools',
    note: {
      es: 'El empaquetador de todos mis proyectos de frontend.',
      en: 'The bundler behind all my front-end projects.',
    },
  },
  {
    id: 'postman',
    name: 'Postman',
    monogram: 'API',
    level: 'tools',
    note: {
      es: 'Para probar la API mientras la escribo y dejar la colección documentada.',
      en: 'To exercise an API while I write it, and to leave the collection documented.',
    },
  },
  {
    id: 'linux',
    name: 'Linux y Nginx',
    monogram: '$_',
    level: 'tools',
    note: {
      es: 'Administro el VPS donde está esta web: Nginx, certificados y cortafuegos.',
      en: 'I run the VPS this site lives on: Nginx, certificates and firewall.',
    },
  },
]

export const stackByLevel = (level: StackLevel): readonly StackItem[] =>
  stack.filter((item) => item.level === level)
