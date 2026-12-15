import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import { CalendarCheck, FileText, MapPinned, MessagesSquare } from 'lucide-react'

import { Eyebrow, MaskedHeading, Reveal } from '@/components/motion/reveal'
import { COMMITMENTS } from '@/data/campaign'

const ICONS = { barrio: MapPinned, consulta: MessagesSquare, cuentas: CalendarCheck, agenda: FileText }

const STEPS = COMMITMENTS.map(step => ({ ...step, icon: ICONS[step.id] }))

/** How the work gets done: a timeline whose line is drawn as the visitor scrolls through it */
export function Commitments() {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <section id='compromisos' className='bg-ink py-24 text-page sm:py-32'>
      <div className='mx-auto grid max-w-[1360px] gap-14 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-10'>
        <div className='lg:sticky lg:top-24 lg:self-start'>
          <Eyebrow index='03' tone='dark'>
            Compromisos
          </Eyebrow>
          <MaskedHeading
            text='Así voy a trabajar'
            accent='trabajar'
            accentClassName='text-brand-soft'
            className='text-[clamp(2.4rem,6vw,5rem)] leading-[0.92]'
          />
          <Reveal delay={0.15} className='mt-8 max-w-md text-lg leading-relaxed text-page/65'>
            Un cargo público es un mandato prestado. Estas son las reglas que me pongo desde el primer día.
          </Reveal>
        </div>

        <ol ref={ref} className='relative space-y-6 pl-10 sm:pl-14'>
          <span aria-hidden className='absolute top-2 bottom-2 left-[15px] w-px bg-page/15 sm:left-[23px]' />
          <motion.span
            aria-hidden
            className='absolute top-2 bottom-2 left-[15px] w-px origin-top bg-brand-soft sm:left-[23px]'
            style={{ scaleY: progress }}
          />
          {STEPS.map((step, index) => (
            <Reveal as='li' key={step.title} delay={index * 0.05} className='relative'>
              <span className='absolute top-6 -left-10 grid size-8 place-items-center rounded-full bg-brand text-white ring-4 ring-ink sm:-left-14 sm:size-12'>
                <step.icon className='size-4 sm:size-5' />
              </span>
              <div className='rounded-2xl border border-page/10 bg-page/[0.04] p-6 transition-colors hover:bg-page/[0.08] sm:p-8'>
                <p className='font-mono text-xs tracking-[0.2em] text-brand-soft uppercase'>{step.when}</p>
                <h3 className='mt-3 font-display text-2xl font-black tracking-[-0.02em] uppercase sm:text-3xl'>{step.title}</h3>
                <p className='mt-3 leading-relaxed text-page/65'>{step.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
