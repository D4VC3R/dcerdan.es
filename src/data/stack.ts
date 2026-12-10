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
    id: 'html-css',
    name: 'HTML / CSS',
    monogram: '</>',
    level: 'solid',
    note: {
      es: 'Marcado semántico, flexbox, grid y diseño adaptable, en CSS directo o con Tailwind. Me importa que un lector de pantalla entienda la página, y el estilo pixel art de esta web es CSS propio.',
      en: 'Semantic markup, flexbox, grid and responsive layouts, in plain CSS or with Tailwind. I care that a screen reader can make sense of the page, and the pixel-art look of this site is custom CSS.',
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
    id: 'laravel',
    name: 'Laravel',
    monogram: 'LV',
    level: 'solid',
    note: {
      es: 'Todo el backend de Kudos y parte de lo que hacía en el trabajo.',
      en: 'The whole Kudos back end, and part of what I did at work.',
    },
  },
  {
    id: 'sql',
    // Los motores van en la nota: con todos en el nombre no cabe en su casilla.
    name: 'SQL',
    monogram: 'SQL',
    level: 'solid',
    note: {
      es: 'PostgreSQL en Kudos, y MySQL y Firebird en el trabajo. Consultas, relaciones e índices; donde más he aprendido es arreglando consultas lentas.',
      en: 'PostgreSQL in Kudos, and MySQL and Firebird at work. Queries, relations and indexes; I learned most of it fixing slow queries.',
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
      es: 'Entornos de desarrollo con Compose e imágenes de producción: el backend de Kudos se publica en GHCR y se despliega en el VPS con ellas.',
      en: 'Development environments with Compose, and production images: the Kudos back end is published to GHCR and deployed on the VPS from them.',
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
    name: 'Linux / Nginx',
    monogram: '$_',
    level: 'tools',
    note: {
      es: 'Administro el VPS donde viven esta web y la API de Kudos: Nginx, certificados y cortafuegos.',
      en: 'I run the VPS that hosts this site and the Kudos API: Nginx, certificates and firewall.',
    },
  },
  {
    id: 'github-actions',
    name: 'GitHub Actions',
    monogram: 'CI',
    level: 'tools',
    note: {
      es: 'CI en cada pull request y despliegue de Kudos con aprobación manual.',
      en: 'CI on every pull request, and Kudos deployments with manual approval.',
    },
  },
  {
    id: 'claude-code',
    name: 'Claude Code',
    monogram: 'AI',
    level: 'tools',
    note: {
      es: 'Kudos 2.0 y esta web están hechas con agentes de IA. Yo diseño el flujo de trabajo y las reglas, reviso lo que hacen y decido qué entra.',
      en: 'Kudos 2.0 and this site were built with AI agents. I design the workflow and the rules, review what they do and decide what goes in.',
    },
  },
]

export const stackByLevel = (level: StackLevel): readonly StackItem[] =>
  stack.filter((item) => item.level === level)
