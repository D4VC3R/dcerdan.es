/** Cadenas de interfaz. Sus claves definen UiKey, que los demás idiomas deben cumplir. */
const es = {
  'nav.label': 'Navegación principal',
  'nav.home': 'Inicio',
  'nav.projects': 'Proyectos',
  'nav.about': 'Sobre mí',
  'nav.stack': 'Stack',
  'nav.contact': 'Contacto',
  'nav.open': 'Abrir menú',
  'nav.close': 'Cerrar menú',

  'a11y.skipToContent': 'Saltar al contenido',
  'a11y.newTab': 'se abre en una pestaña nueva',

  'avatar.hide': 'Ocultar el avatar',
  'avatar.show': 'Mostrar el avatar',

  'sound.on': 'Activar el sonido',
  'sound.off': 'Silenciar el sonido',

  'theme.toLight': 'Cambiar a tema claro',
  'theme.toDark': 'Cambiar a tema oscuro',

  'locale.label': 'Idioma',
  'locale.es': 'Español',
  'locale.en': 'Inglés',
  'locale.es.short': 'ES',
  'locale.en.short': 'EN',

  'period.sameYear': '{from} – {to} de {year}',
  'period.range': '{from} de {fromYear} – {to} de {toYear}',
  'period.open': '{from} de {fromYear} – actualidad',
  'period.years': '{from} – {to}',

  'meta.home.title': 'Desarrollador web',
  'meta.home.description':
    'Desarrollador web junior en Alicante. Trabajo con PHP, React y Laravel. Busco empleo en Alicante, Elche y alrededores, presencial, híbrido o remoto.',
  'meta.projects.description':
    'Proyectos de David Cerdán, con el detalle de cómo están construidos, qué decisiones técnicas tienen detrás y qué aprendió con ellos.',
  'meta.about.description':
    'Experiencia, formación e idiomas de David Cerdán, desarrollador web en Monforte del Cid, Alicante.',
  'meta.stack.description':
    'Tecnologías con las que trabaja David Cerdán y dónde ha usado cada una: React, PHP, Laravel, PostgreSQL, Docker y TypeScript.',
  'meta.contact.description':
    'Cómo contactar con David Cerdán, desarrollador web junior en Alicante: correo, GitHub y LinkedIn.',
  'meta.notFound.description': 'Esta dirección no existe en la web de David Cerdán.',

  'page.projects.title': 'Proyectos',
  'page.about.title': 'Sobre mí',
  'page.stack.title': 'Stack',
  'page.contact.title': 'Contacto',

  'hero.greeting': '> Hola, soy',
  'hero.seeProject': 'Ver {name}',
  'hero.factsLabel': 'Ficha rápida',

  'terminal.whoami': 'whoami',
  'terminal.location': 'ubicacion',
  'terminal.lookingFor': 'busco',
  'terminal.stack': 'stack --solido',

  'home.featured': 'Proyecto destacado',
  'home.stack': 'Con lo que trabajo',
  'home.allProjects': 'Ver todos los proyectos',
  'home.allStack': 'Ver el stack completo',
  'home.stackIntro': 'Lo que mejor domino. El resto está en la página de stack.',
  'home.talk': 'Hablemos',
  'home.talkBody': 'Si lo que has visto te encaja, escríbeme y hablamos.',

  'projects.intro':
    'Cada proyecto tiene su caso de estudio: qué resuelve, cómo está hecho y qué aprendí.',
  'project.readMore': 'Leer más',
  'project.readMoreAbout': 'Leer más sobre {name}',
  'project.demo': 'Abrir la demo',
  'project.code': 'Ver el código',
  'project.back': 'Volver a proyectos',
  'project.demoPending': 'La demo estará disponible en cuanto termine el despliegue.',
  'project.grade': 'Nota {grade}',
  'project.gallery': 'Capturas de {name}',
  'project.shot': 'Captura {n} de {total}: {label}',
  'project.shotPending': 'Captura pendiente',
  'project.facts': 'Ficha técnica',
  'project.year': 'Año',
  'project.kind': 'Tipo',
  'project.gradeLabel': 'Nota',
  'project.gradeValue': '{grade} sobre 10',
  'project.stack.backend': 'Backend',
  'project.stack.frontend': 'Frontend',
  'project.stack.infra': 'Infraestructura',
  'project.toc': 'Apartados',
  'project.progress': 'Lectura del caso de estudio',
  'project.xp': 'XP',

  'about.intro': 'Quién soy, de dónde vengo, dónde he trabajado y qué he estudiado.',
  'about.profile': 'Quién soy',
  'about.experience': 'Experiencia',
  'about.education': 'Formación',
  'about.languages': 'Idiomas',
  'about.availability': 'Disponibilidad',
  'about.cv': 'Descargar el CV en PDF',
  'about.stackUsed': 'Stack',
  'about.journey': 'De dónde vengo',

  'career.latest': 'Último paso',

  'stack.intro': 'Cada tecnología lleva una nota sobre dónde y cómo la he usado.',
  'stack.solid': 'Sólido',
  'stack.using': 'En uso',
  'stack.learning': 'Aprendiendo',
  'stack.tools': 'Herramientas',

  'contact.intro': 'Escríbeme por correo o búscame en GitHub y LinkedIn.',
  'contact.write': 'Escríbeme',
  'contact.emailPending': 'Pendiente de añadir la dirección del dominio.',

  'notFound.title': 'Aquí no hay nada',
  'notFound.body': 'Esta dirección no existe. Puede que el enlace esté mal escrito.',
  'notFound.back': 'Volver al inicio',
  'notFound.gameOver': 'GAME OVER',
  'notFound.continue': '¿Continuar?',
  'notFound.projects': 'Ver proyectos',

  'footer.madeWith':
    'Hecho con React, TypeScript y Tailwind, sin librerías de componentes, y con ayuda de agentes de IA.',
  'footer.code': 'Ver el código',

  'achievements.title': 'Logros',
  'achievements.counter': 'Logros {unlocked}/{total}',
  'achievements.unlocked': 'Logro desbloqueado',
  'achievements.locked': 'Sin desbloquear',
  'achievements.secret': 'Logro secreto',
  'achievements.close': 'Cerrar el aviso',
} as const

export type UiKey = keyof typeof es

export default es
