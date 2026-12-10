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
      es: 'Esta web no usa ninguna librería de componentes. Todo lo que ves está escrito aquí, bordes dentados incluidos.',
      en: 'This site uses no component library. Everything you see was written here, jagged borders and all.',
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
      es: 'Llevo dos años programando. Antes estuve siete en logística, que también enseña a ordenar cosas.',
      en: 'I have been programming for two years. Before that, seven in logistics, which also teaches you to sort things out.',
    },
  },

  {
    id: 'section-home',
    trigger: 'section',
    targetId: 'home',
    text: {
      es: 'Por aquí se empieza. Lo que de verdad quiero que mires está un poco más abajo.',
      en: 'This is the start. The thing I actually want you to look at is a bit further down.',
    },
  },
  {
    id: 'section-projects',
    trigger: 'section',
    targetId: 'projects',
    text: {
      es: 'Hay uno solo, y es a propósito. Cinco fichas a medias no dicen gran cosa de nadie.',
      en: 'There is only one, and that is deliberate. Five half-finished cards say very little about anyone.',
    },
  },
  {
    id: 'section-about',
    trigger: 'section',
    targetId: 'about',
    text: {
      es: 'Aquí está lo de siempre: dónde he trabajado y qué estudié. Sin adornos.',
      en: 'The usual here: where I have worked and what I studied. No embellishment.',
    },
  },
  {
    id: 'section-stack',
    trigger: 'section',
    targetId: 'stack',
    text: {
      es: 'Los niveles están sin inflar. Si pone que estoy aprendiendo algo, es que lo estoy aprendiendo.',
      en: 'These levels are not padded. If it says I am learning something, I am learning it.',
    },
  },

  {
    id: 'project-kudos-points',
    trigger: 'project',
    targetId: 'kudos',
    weight: 2,
    text: {
      es: 'Este fue mi proyecto final de FP. Lo que más me costó fue el sistema de puntos: evitar que alguien vote mil veces tiene miga.',
      en: 'This was my final vocational project. The points system was the hard part: stopping someone voting a thousand times has more to it than it looks.',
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
      es: 'Docker lo uso para levantar entornos. De producción sé lo justo, y prefiero decirlo.',
      en: 'I use Docker to spin up environments. I know just enough about production, and I would rather say so.',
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
      es: 'El correo es lo más rápido. Y si es para decirme que no encajo, también me sirve saberlo.',
      en: 'Email is the quickest. And if it is to tell me I am not the right fit, that helps me too.',
    },
  },

  {
    id: 'egg-clicks',
    trigger: 'easter-egg',
    targetId: 'clicks',
    text: {
      es: 'Vale, ya. Si sigues haciendo clic voy a pensar que te caigo bien.',
      en: 'All right, enough. Keep clicking and I am going to assume you like me.',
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
