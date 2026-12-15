import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { Ear, HeartHandshake, ListChecks } from 'lucide-react'

import { Eyebrow, MaskedHeading, Reveal } from '@/components/motion/reveal'

const PILLARS = [
  {
    icon: Ear,
    title: 'Escuchar',
    text: 'Recorrer los barrios, sentarse en la mesa de la gente y llevar esas conversaciones al Concejo.'
  },
  {
    icon: HeartHandshake,
    title: 'Cuidar',
    text: 'Poner primero a quienes más lo necesitan: niñez, jóvenes, mujeres cabeza de hogar y personas mayores.'
  },
  {
    icon: ListChecks,
    title: 'Cumplir',
    text: 'Compromisos medibles y públicos. Si no se puede contar, no es un compromiso.'
  }
]

export function About() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const photoY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [60, -60])
  const ringRotate = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-30, 40])

  return (
    <section ref={ref} id='quien-soy' className='relative overflow-hidden py-24 sm:py-32'>
      <div className='mx-auto grid max-w-[1360px] items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-20 lg:px-10'>
        {/* Portrait on a lavender sheet, drifting slightly against the scroll */}
        <div className='relative mx-auto w-full max-w-[520px]'>
          <Reveal y={40} className='relative aspect-[4/5] overflow-hidden rounded-[28px] bg-paper'>
            <motion.svg
              aria-hidden
              viewBox='0 0 200 200'
              className='absolute -top-16 -right-16 size-72 text-brand/25'
              style={{ rotate: ringRotate }}
            >
              <defs>
                <path id='ring' d='M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0' />
              </defs>
              <text className='fill-current font-mono text-[13px] tracking-[0.3em] uppercase'>
                <textPath href='#ring'>Escuchar · Cuidar · Cumplir · Escuchar · Cuidar · Cumplir ·</textPath>
              </text>
            </motion.svg>
            <motion.img
              src='/img/vivian-retrato.webp'
              alt='Vivian Baquero con camisa blanca, la mano en el mentón, sonriendo'
              width={785}
              height={1130}
              loading='lazy'
              className='absolute inset-x-0 bottom-0 mx-auto h-[96%] w-auto object-contain'
              style={{ y: photoY }}
            />
          </Reveal>
          <Reveal
            delay={0.3}
            className='absolute -bottom-6 -left-2 rotate-[-3deg] rounded-2xl bg-ink px-5 py-4 text-page shadow-xl sm:-left-8'
          >
            <p className='font-mono text-[11px] tracking-[0.2em] text-page/60 uppercase'>Aspirante al</p>
            <p className='font-display text-2xl font-black tracking-[-0.02em] uppercase'>Concejo</p>
          </Reveal>
        </div>

        <div>
          <Eyebrow index='01'>Quién soy</Eyebrow>
          <MaskedHeading
            text='Soy de aquí y trabajo para aquí'
            accent='aquí'
            className='text-[clamp(2.4rem,6vw,5rem)] leading-[0.92]'
          />
          <Reveal delay={0.15} className='mt-8 max-w-xl space-y-5 text-lg leading-relaxed text-muted-foreground'>
            <p>
              Soy <strong className='font-semibold text-foreground'>Vivian Baquero</strong>. Creo en una política que se hace
              caminando, escuchando y respondiendo. Quiero llegar al Concejo para que las decisiones sobre Villavicencio se tomen
              con la gente, no a sus espaldas.
            </p>
            <p>
              Mi compromiso es simple: estar presente, decir la verdad y rendir cuentas. Esta campaña se construye barrio por
              barrio, y tú puedes ser parte.
            </p>
          </Reveal>

          <ul className='mt-12 grid gap-4 sm:grid-cols-3'>
            {PILLARS.map((pillar, index) => (
              <Reveal
                as='li'
                key={pillar.title}
                delay={0.2 + index * 0.08}
                className='group rounded-2xl border border-border bg-white/50 p-5 transition-colors hover:border-brand/40 hover:bg-white'
              >
                <pillar.icon className='size-6 text-brand transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110' />
                <h3 className='mt-4 font-display text-lg font-black tracking-[-0.01em] uppercase'>{pillar.title}</h3>
                <p className='mt-2 text-sm leading-relaxed text-muted-foreground'>{pillar.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
