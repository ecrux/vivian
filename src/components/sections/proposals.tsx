import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, Check } from 'lucide-react'

import { EASE, Eyebrow, MaskedHeading, Reveal } from '@/components/motion/reveal'
import { PROPOSALS } from '@/data/campaign'
import { cn } from '@/lib/utils'

/** The four proposals as an accordion of tall cards: the open one widens and tells the rest */
export function Proposals() {
  const [active, setActive] = useState(0)
  const reduce = useReducedMotion()

  return (
    <section id='propuestas' className='bg-paper/60 py-24 sm:py-32'>
      <div className='mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10'>
        <div className='flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between'>
          <div>
            <Eyebrow index='02'>Propuestas</Eyebrow>
            <MaskedHeading text='Cuatro apuestas para Villavicencio' accent='Cuatro' className='text-[clamp(2.4rem,6vw,5rem)] leading-[0.92]' />
          </div>
          <Reveal delay={0.1} className='max-w-sm text-muted-foreground'>
            Propuestas concretas, con metas que se pueden seguir mes a mes. Toca cada tarjeta para conocerla.
          </Reveal>
        </div>

        <div className='mt-14 flex flex-col gap-3 lg:h-[520px] lg:flex-row'>
          {PROPOSALS.map((proposal, index) => {
            const open = index === active

            return (
              <motion.article
                key={proposal.id}
                layout={!reduce}
                transition={{ duration: 0.7, ease: EASE }}
                onMouseEnter={() => setActive(index)}
                className={cn(
                  'relative flex min-w-0 cursor-pointer flex-col overflow-hidden rounded-[24px] p-6 sm:p-8',
                  open ? 'lg:flex-[2.6]' : 'lg:flex-1'
                )}
                style={{ backgroundColor: proposal.colors.cover }}
              >
                <button
                  type='button'
                  aria-expanded={open}
                  aria-controls={`propuesta-${proposal.id}`}
                  onClick={() => setActive(index)}
                  className='absolute inset-0 z-10 rounded-[24px]'
                >
                  <span className='sr-only'>{proposal.title}</span>
                </button>

                <div className='flex items-start justify-between gap-4'>
                  <span className='font-mono text-xs tracking-[0.2em] text-ink/60 uppercase'>{proposal.label}</span>
                  <motion.span
                    animate={{ rotate: open ? 45 : 0, backgroundColor: open ? 'var(--ink)' : 'rgba(255,255,255,0.6)' }}
                    transition={{ duration: 0.5, ease: EASE }}
                    className={cn('grid size-10 shrink-0 place-items-center rounded-full', open ? 'text-page' : 'text-ink')}
                  >
                    <ArrowUpRight className='size-5' />
                  </motion.span>
                </div>

                <motion.h3
                  layout={!reduce ? 'position' : false}
                  lang='es'
                  className={cn(
                    'mt-auto pt-10 font-display text-[clamp(1.6rem,2.6vw,2.4rem)] leading-[0.95] font-black tracking-[-0.02em] break-words hyphens-auto text-ink uppercase',
                    !open && 'lg:text-[clamp(1rem,1.35vw,1.3rem)] lg:leading-[1.02]'
                  )}
                >
                  {proposal.title}
                </motion.h3>

                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      id={`propuesta-${proposal.id}`}
                      initial={reduce ? false : { opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.55, ease: EASE }}
                      className='overflow-hidden'
                    >
                      <p className='mt-4 max-w-lg text-ink/75'>{proposal.text}</p>
                      <ul className='mt-5 grid gap-2'>
                        {proposal.points.map(point => (
                          <li key={point} className='flex items-start gap-2 text-sm font-medium text-ink'>
                            <Check className='mt-0.5 size-4 shrink-0' style={{ color: proposal.colors.spine }} strokeWidth={3} />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>

                <span
                  aria-hidden
                  className='absolute right-0 bottom-0 left-0 h-2'
                  style={{ backgroundColor: proposal.colors.spine }}
                />
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
