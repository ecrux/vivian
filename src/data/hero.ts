import type { EliasProps } from '@/components/ui/elias-author-hero'

import { CANDIDATE, PROPOSALS, SOCIALS, THEME } from './campaign'

/** El hero editorial: nombre, retrato, propuestas como libros y la carta a Villavicencio */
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
  navStatus: { label: 'En campaña', detail: CANDIDATE.city },
  name: { first: CANDIDATE.first, last: CANDIDATE.last },
  intro: {
    roles: ['Aspirante al Concejo', 'Villavicencio', 'Meta'],
    headline: ['Una ciudad que', 'escucha, cuida', 'y cumple.'],
    description:
      'Aspiro al Concejo de Villavicencio para llevar la voz de los barrios a donde se toman las decisiones: trabajo en territorio y cuentas claras.'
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
    eyebrow: 'Carta a Villavicencio',
    greeting: 'Querida Villavicencio,',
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
