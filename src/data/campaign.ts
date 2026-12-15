import type { EliasProps } from '@/components/ui/elias-author-hero'

/**
 * Todo el contenido de la landing vive aquí. Los textos marcados con TODO son de ejemplo:
 * reemplázalos por los datos reales de la campaña (ciudad, partido, número en el tarjetón, redes).
 */

export const CANDIDATE = {
  first: 'Vivian',
  last: 'Baquero',
  office: 'Concejo',
  // TODO: ciudad / municipio de la candidatura
  city: 'nuestra ciudad',
  election: 'Elecciones 2027'
}

export const THEME = {
  page: '#f6f3ee',
  accent: '#5b2be0',
  ink: '#18131f',
  muted: '#6f6878',
  paper: '#ebe4f4'
} as const

// TODO: enlaces reales de redes sociales
export const SOCIALS = [
  { label: 'Instagram', href: 'https://www.instagram.com/' },
  { label: 'Facebook', href: 'https://www.facebook.com/' },
  { label: 'TikTok', href: 'https://www.tiktok.com/' },
  { label: 'WhatsApp', href: 'https://wa.me/' }
]

/** Las propuestas se muestran como libros en el hero y como tarjetas en la sección de propuestas */
export const PROPOSALS = [
  {
    id: 'empleo',
    label: 'Propuesta 01',
    title: 'Empleo joven y emprendimiento',
    coverLines: ['Empleo', 'joven,', 'barrio', 'vivo'],
    topics: ['Empleo', 'Juventud'],
    art: 'sunrise' as const,
    colors: { cover: '#f8dccb', type: '#18131f', spine: '#ff9f80' },
    chapter: 'Compromiso',
    chapterTitle: 'Primer empleo',
    text: 'Alianzas con empresas locales para el primer empleo, ferias de emprendimiento en cada comuna y compras públicas que prioricen a los negocios del barrio.',
    points: ['Ruta del primer empleo con empresas aliadas', 'Ferias de emprendimiento por comuna', 'Compras públicas para negocios locales']
  },
  {
    id: 'educacion',
    label: 'Propuesta 02',
    title: 'Educación y cultura cerca de casa',
    coverLines: ['Educar', 'cerca', 'de casa'],
    topics: ['Educación', 'Cultura'],
    art: 'lamp' as const,
    colors: { cover: '#d3e3d2', type: '#18131f', spine: '#8fb59a' },
    chapter: 'Compromiso',
    chapterTitle: 'Luces encendidas',
    text: 'Bibliotecas y casas de cultura abiertas en la noche y los fines de semana, con refuerzo escolar gratuito y programas de arte para niñas, niños y jóvenes.',
    points: ['Bibliotecas abiertas en horario extendido', 'Refuerzo escolar gratuito', 'Arte y deporte para la niñez']
  },
  {
    id: 'movilidad',
    label: 'Propuesta 03',
    title: 'Barrios seguros y bien conectados',
    coverLines: ['Barrios', 'que se', 'caminan'],
    topics: ['Seguridad', 'Movilidad'],
    art: 'path' as const,
    colors: { cover: '#e2daf0', type: '#18131f', spine: '#b4a6d8' },
    chapter: 'Compromiso',
    chapterTitle: 'Volver a casa',
    text: 'Senderos iluminados, andenes accesibles y rutas de transporte que lleguen a los barrios. Una ciudad donde volver a casa de noche no da miedo.',
    points: ['Senderos peatonales iluminados', 'Andenes accesibles para todas las personas', 'Rutas de transporte hasta los barrios']
  },
  {
    id: 'concejo-abierto',
    label: 'Propuesta 04',
    title: 'Concejo abierto y rendición de cuentas',
    coverLines: ['Concejo', 'abierto,', 'cuentas', 'claras'],
    topics: ['Transparencia', 'Participación'],
    art: 'days' as const,
    colors: { cover: '#d3e6f1', type: '#18131f', spine: '#a3c8de' },
    chapter: 'Compromiso',
    chapterTitle: 'Cada mes, en público',
    text: 'Agenda pública, votaciones explicadas y un informe de gestión cada mes. Lo que se decide en el Concejo se cuenta en el barrio.',
    points: ['Informe de gestión mensual', 'Agenda y votos publicados', 'Cabildos abiertos en los barrios']
  }
]

export const HERO: EliasProps = {
  brand: { name: CANDIDATE.first, href: '#top' },
  navLinks: {
    left: [
      { label: 'Inicio', href: '#top', active: true },
      { label: 'Quién soy', href: '#quien-soy' }
    ],
    right: [
      { label: 'Propuestas', href: '#propuestas' },
      { label: 'Compromisos', href: '#compromisos' }
    ]
  },
  navCta: { label: 'Súmate', href: '#sumate' },
  navStatus: { label: 'En campaña', detail: `${CANDIDATE.office} · ${CANDIDATE.election}` },
  name: { first: CANDIDATE.first, last: CANDIDATE.last },
  intro: {
    roles: ['Aspirante al Concejo', 'Comunidad', 'Gestión'],
    headline: ['Una ciudad que', 'escucha, cuida', 'y cumple.'],
    description:
      'Aspiro al Concejo para llevar la voz de los barrios a donde se toman las decisiones: con trabajo en territorio, cuentas claras y resultados que se puedan medir.'
  },
  portrait: {
    src: '/img/vivian-hero.webp',
    width: 854,
    height: 1216,
    alt: 'Vivian Baquero sonriendo, con los brazos cruzados y camisa lila'
  },
  books: PROPOSALS.map(({ id: _id, points: _points, ...book }) => book),
  bookCard: { href: '#propuestas', open: 'Abrir', close: 'Cerrar y ver la siguiente propuesta:', folio: '1' },
  letter: {
    eyebrow: 'Carta a mi ciudad',
    greeting: 'Querida ciudad,',
    stamp: 'Firmado',
    postmark: 'Mañana',
    seal: 'V',
    sealing: 'Sellado para mañana',
    messages: [
      'Voy a escuchar antes de votar: cada decisión pasará primero por el barrio.',
      'Voy a rendir cuentas cada mes, con datos y sin excusas.',
      'Voy a defender el primer empleo de nuestros jóvenes.',
      'Voy a trabajar para que volver a casa de noche sea tranquilo.'
    ],
    counter: 'Compromiso'
  },
  socialLinks: SOCIALS.slice(0, 3),
  theme: THEME,
  labels: { locale: 'es-CO', nav: 'Principal', socials: 'Redes sociales', readAbout: 'Leer sobre' },
  motion: { cursor: { readLabel: 'Abrir' } }
}
