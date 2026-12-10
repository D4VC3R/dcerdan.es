import type { ExperienceItem } from '@/data/types'

export const experience: readonly ExperienceItem[] = [
  {
    id: 'gb-grupajes',
    company: 'GB Grupajes S.L.',
    role: { es: 'Desarrollador web', en: 'Web developer' },
    from: '2026-03',
    to: '2026-09',
    summary: {
      es: 'Transporte internacional de mercancías. Entré como alumno en prácticas de FP y me quedé contratado.',
      en: 'International freight forwarding. I joined as a vocational-training intern and was then hired.',
    },
    highlights: {
      es: [
        'Integraciones con las APIs de agencias externas para intercambiar expediciones sin meterlas a mano.',
        'Generación automática de la documentación legal que acompaña a cada envío.',
        'Aplicación interna para que los conductores consulten y cierren sus rutas.',
        'Soporte de sistemas del día a día.',
      ],
      en: [
        'Integrations with partner agencies’ APIs, so shipments no longer had to be keyed in by hand.',
        'Automatic generation of the legal paperwork that travels with every shipment.',
        'An internal app for drivers to check and close their routes.',
        'Day-to-day systems support.',
      ],
    },
    stack: ['PHP', 'React', 'MySQL', 'Firebird'],
    illustration: 'truck',
  },
  {
    id: 'sweet-code-chef',
    company: 'Sweet Code Chef S.L.',
    role: { es: 'Prácticas de desarrollo web', en: 'Web development internship' },
    from: '2025-04',
    to: '2025-06',
    summary: {
      es: 'Prácticas del ciclo formativo, en remoto.',
      en: 'Vocational-training placement, fully remote.',
    },
    highlights: {
      es: [
        'Desarrollo y mantenimiento de sitios en WordPress.',
        'Personalización de temas y plugins con PHP y JavaScript.',
      ],
      en: [
        'Building and maintaining WordPress sites.',
        'Customising themes and plugins with PHP and JavaScript.',
      ],
    },
    stack: ['WordPress', 'PHP', 'JavaScript'],
    illustration: 'laptop',
  },
]
