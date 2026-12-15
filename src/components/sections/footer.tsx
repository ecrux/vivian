import { motion, useReducedMotion } from 'motion/react'
import { ArrowUp } from 'lucide-react'

import { EASE } from '@/components/motion/reveal'
import { CANDIDATE, SOCIALS } from '@/data/campaign'

export function Footer() {
  const reduce = useReducedMotion()

  return (
    <footer className='overflow-hidden bg-ink pt-20 text-page'>
      <div className='mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10'>
        <div className='flex flex-col gap-10 md:flex-row md:items-end md:justify-between'>
          <div>
            <p className='font-mono text-xs tracking-[0.2em] text-page/50 uppercase'>
              {CANDIDATE.office} de {CANDIDATE.city} · {CANDIDATE.election}
            </p>
            <p className='mt-4 max-w-md text-2xl leading-snug font-medium'>
              Una ciudad que escucha, cuida y cumple. <span className='text-brand-soft'>Empieza en tu barrio.</span>
            </p>
          </div>
          <nav aria-label='Redes sociales'>
            <ul className='flex flex-wrap gap-x-6 gap-y-3'>
              {SOCIALS.map(social => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target='_blank'
                    rel='noreferrer'
                    className='text-sm font-medium text-page/70 underline-offset-4 transition-colors hover:text-page hover:underline'
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <motion.p
          aria-hidden
          initial={reduce ? false : { y: '40%', opacity: 0 }}
          whileInView={{ y: '0%', opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: EASE }}
          className='mt-16 font-display text-[23vw] leading-[0.78] font-black tracking-[-0.05em] text-page uppercase lg:text-[21vw]'
          style={{ WebkitTextStroke: '0' }}
        >
          {CANDIDATE.first}
          <span className='text-brand'>.</span>
        </motion.p>

        <div className='flex flex-col gap-4 border-t border-page/10 py-6 text-xs text-page/45 sm:flex-row sm:items-center sm:justify-between'>
          <p>
            © {new Date().getFullYear()} Campaña {CANDIDATE.first} {CANDIDATE.last} al {CANDIDATE.office} de {CANDIDATE.city}, {CANDIDATE.region}.
          </p>
          <a href='#top' className='inline-flex items-center gap-2 transition-colors hover:text-page'>
            Volver arriba <ArrowUp className='size-3.5' />
          </a>
        </div>
      </div>
    </footer>
  )
}
