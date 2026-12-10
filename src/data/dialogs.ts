import type { Dialog } from '@/data/types'

export const dialogs: readonly Dialog[] = [
  {
    id: 'welcome-1',
    trigger: 'welcome',
    text: {
      es: 'Hola. Soy David, o la versión de 32 píxeles. Mira lo que quieras; si tienes prisa, la ficha de Kudos es la que más cuenta de mí.',
      en: 'Hi. I am David, or the 32-pixel version. Have a look around; if you are in a hurry, the Kudos case study says the most about me.',
    },
  },

  {
    id: 'idle-libs',
    trigger: 'idle',
    text: {
      es: 'Esta web no usa librerías de componentes: cada botón y cada borde dentado están hechos para ella.',
      en: 'This site uses no component library: every button and every jagged border was made for it.',
    },
  },
  {
    id: 'idle-eyes',
    trigger: 'idle',
    text: {
      es: 'Las pupilas te siguen, pero solo dos píxeles. Con más, mareaba.',
      en: 'My pupils follow you, but only by two pixels. Any more and it made people dizzy.',
    },
  },
  {
    id: 'idle-light-theme',
    trigger: 'idle',
    text: {
      es: 'El tema claro me costó más que el oscuro. Los colores de la NES sobre gris claro no hay quien los lea.',
      en: 'The light theme was harder than the dark one. NES colours on light grey are almost unreadable.',
    },
  },
  {
    id: 'idle-collapse',
    trigger: 'idle',
    weight: 2,
    text: {
      es: 'Si te molesta que me mueva mientras lees, el botón de al lado me pliega y me quedo quieto.',
      en: 'If me moving about while you read is annoying, the button beside me folds me away.',
    },
  },
  {
    id: 'idle-map',
    trigger: 'idle',
    text: {
      es: 'Estoy dibujado con un mapa de caracteres, una letra por píxel. En el código se ve el dibujo tal cual.',
      en: 'I am drawn with a character map, one letter per pixel. You can see the drawing in the code itself.',
    },
  },
  {
    id: 'idle-logistics',
    trigger: 'idle',
    text: {
      es: 'Antes de programar pasé siete años en logística. Ordenar un almacén y ordenar código se parecen más de lo que crees.',
      en: 'Before programming I spent seven years in logistics. Organising a warehouse and organising code have more in common than you would think.',
    },
  },

  {
    id: 'section-home',
    trigger: 'section',
    targetId: 'home',
    text: {
      es: 'De vuelta al inicio. El menú de arriba te lleva a cada sección.',
      en: 'Back at the start. The menu at the top takes you to every section.',
    },
  },
  {
    id: 'section-projects',
    trigger: 'section',
    targetId: 'projects',
    text: {
      es: 'Aquí tienes los proyectos que he desarrollado. De momento hay uno, pero guarda la página: pronto habrá novedades.',
      en: 'Here are the projects I have built. There is just one for now, but bookmark the page: more is on the way.',
    },
  },
  {
    id: 'section-about',
    trigger: 'section',
    targetId: 'about',
    text: {
      es: 'Aquí cuento de dónde vengo, qué estudié y cómo acabé programando.',
      en: 'Here I tell you where I come from, what I studied and how I ended up programming.',
    },
  },
  {
    id: 'section-stack',
    trigger: 'section',
    targetId: 'stack',
    text: {
      es: 'Las he ordenado según cuánto las uso de verdad, de lo que mejor domino a lo que estoy aprendiendo.',
      en: 'I have sorted them by how much I really use them, from what I know best to what I am still learning.',
    },
  },

  {
    id: 'project-kudos-points',
    trigger: 'project',
    targetId: 'kudos',
    weight: 2,
    text: {
      es: 'Empezó como mi proyecto final de FP y lo he llevado hasta producción. Puedes probarlo en kudos.dcerdan.es.',
      en: 'It started as my final vocational project and I have taken it all the way to production. You can try it at kudos.dcerdan.es.',
    },
  },
  {
    id: 'project-kudos-actions',
    trigger: 'project',
    targetId: 'kudos',
    text: {
      es: 'De Kudos me quedo con las Actions. Meter cada caso de uso entero en una transacción me ahorró muchos líos.',
      en: 'What I keep from Kudos is the Actions. Putting each whole use case inside a transaction saved me a lot of trouble.',
    },
  },

  {
    id: 'stack-react',
    trigger: 'stack',
    targetId: 'react',
    text: {
      es: 'Con React llevo desde el principio. Es donde más suelto estoy.',
      en: 'React has been with me from the start. It is where I am most comfortable.',
    },
  },
  {
    id: 'stack-php',
    trigger: 'stack',
    targetId: 'php',
    text: {
      es: 'A PHP le llueven palos y es con lo que más horas llevo. Nos entendemos bien.',
      en: 'PHP gets a lot of stick and it is what I have spent most hours in. We get along.',
    },
  },
  {
    id: 'stack-typescript',
    trigger: 'stack',
    targetId: 'typescript',
    text: {
      es: 'Con TypeScript todavía me peleo. Esta web está en modo estricto justo por eso.',
      en: 'TypeScript still fights back. This site runs in strict mode for exactly that reason.',
    },
  },
  {
    id: 'stack-laravel',
    trigger: 'stack',
    targetId: 'laravel',
    text: {
      es: 'Laravel es donde más cómodo me siento en backend. Kudos está entero ahí.',
      en: 'Laravel is where I am happiest on the back end. Kudos is built entirely on it.',
    },
  },
  {
    id: 'stack-docker',
    trigger: 'stack',
    targetId: 'docker',
    text: {
      es: 'Uso Docker en local y en producción: Kudos se despliega como imágenes publicadas en GHCR.',
      en: 'I use Docker both locally and in production: Kudos is deployed as images published to GHCR.',
    },
  },
  {
    id: 'stack-testing',
    trigger: 'stack',
    targetId: 'testing',
    text: {
      es: 'Los tests me parecían trabajo extra hasta que uno me avisó de algo que acababa de romper.',
      en: 'Tests felt like extra work until one of them told me about something I had just broken.',
    },
  },
  {
    id: 'stack-linux',
    trigger: 'stack',
    targetId: 'linux',
    text: {
      es: 'El servidor donde vive esta web lo administro yo. Nginx, certificados y poco más.',
      en: 'I run the server this site lives on myself. Nginx, certificates, not much more.',
    },
  },

  {
    id: 'contact-1',
    trigger: 'contact',
    text: {
      es: 'El correo es la forma más rápida de hablar conmigo.',
      en: 'Email is the quickest way to reach me.',
    },
  },

  {
    id: 'egg-clicks',
    trigger: 'easter-egg',
    targetId: 'clicks',
    text: {
      es: 'Que sí, toma tu logro y déjame tranquilo.',
      en: 'Fine, take your achievement and leave me alone.',
    },
  },
  {
    // Lo mismo, cuando el logro ya estaba conseguido de antes.
    id: 'egg-clicks-again',
    trigger: 'easter-egg',
    targetId: 'clicks-again',
    text: {
      es: 'Estás desgastando tu ratón en vano.',
      en: 'You are wearing out your mouse for nothing.',
    },
  },
  {
    id: 'egg-konami',
    trigger: 'easter-egg',
    targetId: 'konami',
    text: {
      es: 'Anda, el código Konami. No da vidas extra, pero me ha hecho ilusión.',
      en: 'Well, the Konami code. No extra lives, but it made my day.',
    },
  },
  {
    id: 'egg-patience',
    trigger: 'easter-egg',
    targetId: 'patience',
    text: {
      es: 'Llevas un rato en esta página. Si hay algo que no se entiende, dímelo por correo y lo arreglo.',
      en: 'You have been on this page a while. If something is unclear, email me and I will fix it.',
    },
  },
]
