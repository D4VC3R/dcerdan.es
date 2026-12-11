import type { Project } from '@/data/types'

export const projects: readonly Project[] = [
  {
    slug: 'kudos',
    name: 'Kudos',
    year: 2026,
    kind: {
      es: 'Proyecto final de FP',
      en: 'Final vocational-training project',
    },
    grade: 8,
    featured: true,
    screenshots: [
      {
        src: '/projects/kudos/inicio.jpg',
        thumb: '/projects/kudos/inicio-mini.jpg',
        label: { es: 'Portada', en: 'Home page' },
        alt: {
          es: 'Portada de Kudos: buscador, las cuatro categorías y una fila de populares con películas, series, juegos y destinos.',
          en: 'Kudos home page: search bar, the four categories and a row of popular films, series, games and destinations.',
        },
      },
      {
        src: '/projects/kudos/categoria.jpg',
        thumb: '/projects/kudos/categoria-mini.jpg',
        label: { es: 'Categoría', en: 'Category' },
        alt: {
          es: 'Categoría Películas de Kudos: accesos para votar, proponer y explorar, y una fila de películas destacadas.',
          en: 'Kudos Films category: shortcuts to vote, propose and explore, and a row of featured films.',
        },
      },
      {
        src: '/projects/kudos/ficha.jpg',
        thumb: '/projects/kudos/ficha-mini.jpg',
        label: { es: 'Ficha', en: 'Item page' },
        alt: {
          es: 'Ficha de Grand Theft Auto V en Kudos: portada, plataformas, estudio y la nota de la comunidad con el reparto de los votos.',
          en: 'Grand Theft Auto V page on Kudos: cover, platforms, studio and the community score with the vote breakdown.',
        },
      },
      {
        src: '/projects/kudos/tema.jpg',
        thumb: '/projects/kudos/tema-mini.jpg',
        label: { es: 'Tema oscuro', en: 'Dark theme' },
        alt: {
          es: 'Portada de Kudos con el tema Videoclub en modo oscuro.',
          en: 'Kudos home page with the Videoclub theme in dark mode.',
        },
      },
    ],
    demoUrl: 'https://kudos.dcerdan.es',
    codeUrl: 'https://github.com/D4VC3R/Proyecto-Kudos',
    tags: ['Laravel', 'React', 'PostgreSQL', 'Redis', 'Docker'],
    stackGroups: [
      {
        id: 'backend',
        items: ['Laravel 12', 'PHP 8.5', 'PostgreSQL', 'Redis', 'Sanctum', 'PHPUnit'],
      },
      {
        id: 'frontend',
        items: [
          'React',
          'Vite',
          'Tailwind',
          'React Router',
          'React Query',
          'Zustand',
          'React Hook Form',
          'Zod',
        ],
      },
      {
        id: 'infra',
        items: ['Docker', 'GitHub Actions', 'GHCR', 'Nginx', 'Vercel'],
      },
    ],
    summary: {
      es: 'Comunidad para puntuar películas, series, videojuegos y destinos, con gamificación. Proyecto final de FP (nota 8) que después llevé a producción.',
      en: 'A community for rating films, series, video games and destinations, with game mechanics. My final vocational-training project (graded 8/10), which I later took to production.',
    },
    sections: [
      {
        id: 'problema',
        kind: 'text',
        title: { es: 'Qué resuelve', en: 'What it does' },
        body: {
          es: [
            'En Kudos puntúas lo que conoces de cuatro catálogos: películas, series, videojuegos y destinos. Lo que aún no conoces lo añades a tus listas, públicas o privadas, y si algo no está, lo propones. Quien participa suma kudos y sube en una clasificación general.',
            'El catálogo no se teclea a mano: se importa de TMDB, IGDB y Wikidata con colas de trabajos que respetan el límite de cada API. Puntuar es la parte fácil. El trabajo de verdad está en que los puntos signifiquen algo y en que nadie pueda inflarlos.',
          ],
          en: [
            'In Kudos you rate what you know from four catalogues: films, series, video games and destinations. What you have not seen yet goes into your lists, public or private, and if something is missing, you propose it. People who take part earn kudos and climb an overall leaderboard.',
            'Nobody types the catalogue in by hand: it is imported from TMDB, IGDB and Wikidata through job queues that respect each API’s rate limit. Rating is the easy part. The real work is making the points mean something, and making sure nobody can inflate them.',
          ],
        },
      },
      {
        id: 'construccion',
        kind: 'text',
        title: { es: 'Cómo está construido', en: 'How it is built' },
        body: {
          es: [
            'El backend es Laravel 12 sobre PHP 8.5, con PostgreSQL y Redis, levantado con Docker, y la autenticación va por token con Sanctum.',
            'Sobre el MVC de toda la vida añadí dos capas. Las Actions son casos de uso completos que se ejecutan dentro de una transacción: registrar un voto, aceptar una propuesta, moderar un comentario. Los Services guardan la lógica que comparten varias Actions. La validación vive en Form Requests, la forma de la respuesta en Resources y los permisos en Policies. Lo que tarda, como el correo o importar un ítem del catálogo, se va a una cola de Jobs.',
            'El frontend es React con Vite y Tailwind. Axios está centralizado en un módulo con los interceptores del token, Zustand lleva el estado de sesión, React Query se ocupa de todo lo que viene del servidor y los formularios van con React Hook Form y Zod.',
          ],
          en: [
            'The back end is Laravel 12 on PHP 8.5, with PostgreSQL and Redis, running in Docker, with token authentication through Sanctum.',
            'On top of plain MVC I added two layers. Actions are complete use cases that run inside a transaction: recording a vote, approving a submission, moderating a comment. Services hold the logic several Actions share. Validation lives in Form Requests, response shape in Resources, permissions in Policies. Anything slow, such as email or importing a catalogue item, goes to a queue of Jobs.',
            'The front end is React with Vite and Tailwind. Axios sits in one module with the token interceptors, Zustand holds the session state, React Query handles everything that comes from the server, and forms use React Hook Form with Zod.',
          ],
        },
      },
      {
        id: 'produccion',
        kind: 'text',
        title: { es: 'Cómo llega a producción', en: 'How it ships' },
        body: {
          es: [
            'Cada cambio entra por un pull request y el CI de GitHub Actions lo bloquea si falla algo: más de mil tests de PHPUnit sobre PostgreSQL, el build del frontend y la revisión de los scripts de despliegue.',
            'Al fusionar en main se publican en GHCR las imágenes Docker del backend, etiquetadas con el commit. Para desplegar creo una release y apruebo el despliegue. El pipeline hace una copia de la base de datos, arranca las imágenes nuevas en el VPS, comprueba la salud de la API desde fuera y solo entonces publica el frontend en Vercel. Si algo va mal, volver a la versión anterior es un comando.',
            'Como es una SPA, los buscadores y las redes sociales reciben aparte una versión con su título, su descripción y sus datos estructurados, y un sitemap generado desde la API.',
          ],
          en: [
            'Every change goes in through a pull request, and GitHub Actions blocks it if anything fails: more than a thousand PHPUnit tests on PostgreSQL, the front-end build and a check of the deployment scripts.',
            'Merging into main publishes the back-end Docker images to GHCR, tagged with the commit. To deploy, I cut a release and approve the deployment. The pipeline backs up the database, starts the new images on the VPS, checks the API’s health from outside and only then publishes the front end on Vercel. If something goes wrong, rolling back is a single command.',
            'Since it is a single-page app, search engines and social networks get their own version of each page with its title, description and structured data, plus a sitemap generated by the API.',
          ],
        },
      },
      {
        id: 'agentes',
        kind: 'text',
        title: { es: 'Cómo trabajo con agentes de IA', en: 'How I work with AI agents' },
        body: {
          es: [
            'La versión 2.0 la desarrollé con agentes de IA, y la parte que más me enseñó fue diseñar cómo trabajan. Cada tarea del roadmap tiene su issue y pasa por cuatro agentes: uno planifica leyendo el código, otro implementa el plan, un tercero lo verifica por su cuenta y el último abre el pull request y lo fusiona solo si el CI está en verde.',
            'Mi trabajo está en lo que los agentes no deciden: qué se construye y en qué orden, las reglas que deben cumplir, revisar sus decisiones y todo lo que toca producción, que solo hago yo. Así salieron más de cien tareas y noventa pull requests en el repositorio, todos a la vista.',
          ],
          en: [
            'I built version 2.0 with AI agents, and what taught me most was designing how they work. Every roadmap task has its own issue and goes through four agents: one plans by reading the code, another implements the plan, a third verifies it independently and the last one opens the pull request and merges it only when CI is green.',
            'My job is what the agents do not decide: what gets built and in what order, the rules they must follow, reviewing their decisions, and everything that touches production, which only I do. That produced more than a hundred tasks and ninety pull requests in the repository, all of them public.',
          ],
        },
      },
      {
        id: 'decisiones',
        kind: 'decisions',
        title: { es: 'Decisiones técnicas', en: 'Technical decisions' },
        items: [
          {
            id: 'puntos',
            title: {
              es: 'Puntos que no se pueden cobrar dos veces',
              en: 'Points that cannot be collected twice',
            },
            body: {
              es: 'Cada acción que da kudos lleva una clave con el tipo de acción, el usuario y el objetivo, y la base de datos la protege con un índice único. Si la clave ya existe no se paga, así que votar y desvotar el mismo ítem en bucle no genera nada, y ni un reintento del cliente ni dos peticiones a la vez cuentan doble.',
              en: 'Every action that awards kudos carries a key made of the action type, the user and the target, and a unique index in the database protects it. If the key already exists nothing is paid, so voting and un-voting the same item in a loop earns nothing, and neither a client retry nor two simultaneous requests count twice.',
            },
          },
          {
            id: 'tope-diario',
            title: {
              es: 'Kudos por voto, con tope diario',
              en: 'Kudos per vote, with a daily cap',
            },
            body: {
              es: 'Solo el primer voto a cada ítem da kudos, y como mucho veinte al día. El contador está en Redis y caduca a medianoche, así que la base de datos no tiene que llevar la cuenta.',
              en: 'Only the first vote on each item earns kudos, and twenty a day at most. The counter lives in Redis and expires at midnight, so the database does not have to keep count.',
            },
          },
          {
            id: 'rachas',
            title: {
              es: 'Rachas con bonus aleatorio',
              en: 'Login streaks with a random bonus',
            },
            body: {
              es: 'Entrar cada día alarga la racha, y cada día de racha paga más y tiene una probabilidad de multiplicar la recompensa. Lo del azar fue a propósito: con una cantidad fija la recompensa se vuelve previsible en dos días.',
              en: 'Showing up daily extends the streak, and each day of the streak pays more and has a chance of multiplying the reward. The chance was deliberate: a fixed amount becomes predictable within two days.',
            },
          },
          {
            id: 'moderacion',
            title: {
              es: 'Moderación antes de publicar',
              en: 'Moderation before publishing',
            },
            body: {
              es: 'Las propuestas de ítems nuevos pasan por una cola de revisión, y los comentarios, las listas y los perfiles se pueden denunciar. Desde el panel se revisa todo, se oculta o se borra lo que no cumple y se banea a quien insiste.',
              en: 'Submissions for new items go through a review queue, and comments, lists and profiles can be reported. The admin panel is where all of it gets reviewed, whatever breaks the rules is hidden or deleted, and persistent offenders get banned.',
            },
          },
        ],
      },
      {
        id: 'aprendido',
        kind: 'text',
        title: { es: 'Qué aprendí', en: 'What I learned' },
        body: {
          es: [
            'Lo que más me costó fue el sistema de puntos. Evitar que alguien vote mil veces seguidas tiene más miga de la que parece: hay condiciones de carrera, reintentos del cliente y peticiones que llegan a la vez. Ahí entendí para qué sirven de verdad las transacciones, y por qué conviene que un caso de uso entero sea una sola unidad.',
            'Con los tests me pasó algo parecido. Los escribía porque tocaba, hasta que toqué el cálculo de puntos por tercera vez y me avisaron de lo que acababa de romper. Desde entonces empiezo por ellos en la parte que sé que voy a cambiar más.',
          ],
          en: [
            'The points system was the hard part. Stopping someone from voting a thousand times in a row has more to it than it looks: race conditions, client retries, requests arriving at the same instant. That is where I understood what transactions are actually for, and why a whole use case should be one unit.',
            'Tests went much the same way. I wrote them because I was supposed to, until I changed the point calculation for the third time and they told me what I had just broken. Now I start with them wherever I know I will keep making changes.',
          ],
        },
      },
      {
        id: 'distinto',
        kind: 'text',
        title: { es: 'Qué haría distinto', en: 'What I would change' },
        body: {
          es: [
            'Empecé metiendo lógica en los controladores y saqué las Actions más tarde. La refactorización me costó bastante más de lo que habría costado empezar así.',
            'En el frontend acabé con componentes que hacían tres cosas porque los fui ampliando sobre la marcha. En la 2.0 estoy sacando esa lógica a hooks; hoy los partiría desde el principio, en cuanto el segundo efecto no tiene nada que ver con el primero.',
            'Y documentaría el contrato de la API desde el primer endpoint. Escribirlo al final es hacer arqueología de tu propio código.',
          ],
          en: [
            'I started with logic in the controllers and pulled the Actions out later. That refactor cost me considerably more than building it that way from the start would have.',
            'On the front end I ended up with components doing three jobs because I kept extending them as I went. In version 2.0 I am moving that logic into hooks; today I would split them from the start, as soon as the second effect has nothing to do with the first.',
            'And I would write the API contract from the first endpoint. Writing it at the end is archaeology on your own code.',
          ],
        },
      },
    ],
  },
]

const featured = projects.find((project) => project.featured) ?? projects[0]
if (!featured) {
  throw new Error('projects.ts está vacío: el inicio necesita al menos un proyecto')
}

export const featuredProject: Project = featured

export const findProject = (slug: string): Project | undefined =>
  projects.find((project) => project.slug === slug)
