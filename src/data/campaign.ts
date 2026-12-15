/**
 * Todo el contenido de la landing vive aquí. Los textos marcados con TODO son de ejemplo:
 * reemplázalos por los datos reales de la campaña (partido, número en el tarjetón, redes).
 */

export const CANDIDATE = {
  first: 'Vivian',
  last: 'Baquero',
  office: 'Concejo',
  city: 'Villavicencio',
  region: 'Meta',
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

/**
 * SEO, SEM y GEO. La URL pública se define con VITE_SITE_URL (ver .env.example); con ella se generan la URL
 * canónica, las imágenes para redes, robots.txt, sitemap.xml y llms.txt al compilar.
 */
export const SEO = {
  title: 'Vivian Baquero | Aspirante al Concejo de Villavicencio 2027',
  description:
    'Vivian Baquero aspira al Concejo de Villavicencio, Meta, en las elecciones de 2027. Conoce sus propuestas de empleo joven, educación, barrios seguros y concejo abierto, y súmate a la campaña.',
  shareTitle: 'Vivian Baquero · Concejo de Villavicencio 2027',
  shareDescription: 'Una ciudad que escucha, cuida y cumple. Conoce las propuestas de Vivian Baquero para Villavicencio y súmate.',
  image: '/img/og-vivian.jpg',
  imageAlt: 'Vivian Baquero, aspirante al Concejo de Villavicencio 2027',
  keywords: [
    'Vivian Baquero',
    'Concejo de Villavicencio',
    'candidatos al Concejo de Villavicencio 2027',
    'elecciones Villavicencio 2027',
    'concejal Villavicencio',
    'elecciones Meta 2027'
  ]
}

/** Cómo se hace el trabajo: la línea de tiempo de la sección Compromisos */
export const COMMITMENTS = [
  {
    id: 'barrio',
    when: 'Cada semana',
    title: 'Oficina en el barrio',
    text: 'Una jornada itinerante de atención para recibir solicitudes sin intermediarios.'
  },
  {
    id: 'consulta',
    when: 'Antes de votar',
    title: 'Consulta ciudadana',
    text: 'Los proyectos importantes se explican y se debaten con la comunidad antes de votarlos.'
  },
  {
    id: 'cuentas',
    when: 'Cada mes',
    title: 'Rendición de cuentas',
    text: 'Un informe público con lo hecho, lo pendiente y por qué. Con datos, en lenguaje claro.'
  },
  {
    id: 'agenda',
    when: 'Siempre',
    title: 'Agenda y votos públicos',
    text: 'Con quién me reúno y cómo voto, publicado para que cualquiera lo pueda revisar.'
  }
] as const

/**
 * Preguntas frecuentes: respuestas cortas y directas, pensadas para buscadores y asistentes de IA
 * (ChatGPT, Gemini, Perplexity), que citan mejor un dato claro que un párrafo largo.
 */
export const FAQ = [
  {
    q: '¿Quién es Vivian Baquero?',
    a: 'Vivian Baquero es aspirante al Concejo de Villavicencio, Meta, para las elecciones territoriales de 2027. Su campaña propone una política que se hace en los barrios: escuchar, cuidar y cumplir.'
  },
  {
    q: '¿A qué cargo aspira Vivian Baquero?',
    a: 'Vivian Baquero aspira a ser concejal de Villavicencio en las elecciones territoriales de Colombia de octubre de 2027.'
  },
  {
    q: '¿Cuáles son las propuestas de Vivian Baquero para Villavicencio?',
    a: 'Sus cuatro propuestas son: empleo joven y emprendimiento, educación y cultura cerca de casa, barrios seguros y bien conectados, y un Concejo abierto con rendición de cuentas mensual.'
  },
  {
    q: '¿Cómo rendirá cuentas si llega al Concejo?',
    a: 'Con un informe público de gestión cada mes, la agenda y los votos publicados, consultas ciudadanas antes de votar los proyectos importantes y una oficina itinerante en los barrios cada semana.'
  },
  {
    q: '¿Cómo puedo apoyar la campaña de Vivian Baquero?',
    a: 'Puedes inscribirte en el formulario «Súmate» de esta página como voluntaria o voluntario, testigo electoral, difundiendo en redes o abriendo tu casa para una reunión con vecinos.'
  }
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
