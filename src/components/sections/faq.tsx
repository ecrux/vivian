import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Plus } from 'lucide-react'

import { EASE, Eyebrow, MaskedHeading, Reveal } from '@/components/motion/reveal'
import { FAQ } from '@/data/campaign'
import { cn } from '@/lib/utils'

/** Short, direct answers: what people ask search engines and AI assistants about the campaign */
export function Faq() {
  const reduce = useReducedMotion()
  const [open, setOpen] = useState(0)

  return (
    <section id='preguntas' aria-labelledby='preguntas-titulo' className='bg-paper/60 py-24 sm:py-32'>
      <div className='mx-auto grid max-w-[1360px] gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:px-10'>
        <div>
          <Eyebrow index='04'>Preguntas frecuentes</Eyebrow>
          <div id='preguntas-titulo'>
            <MaskedHeading text='Lo que nos preguntan' accent='preguntan' className='text-[clamp(2.4rem,6vw,5rem)] leading-[0.92]' />
          </div>
          <Reveal delay={0.1} className='mt-8 max-w-sm text-lg leading-relaxed text-muted-foreground'>
            Lo esencial sobre Vivian Baquero y su aspiración al Concejo de Villavicencio, en pocas palabras.
          </Reveal>
        </div>

        <ul className='divide-y divide-ink/10 border-y border-ink/10'>
          {FAQ.map((item, index) => {
            const isOpen = open === index
            const panel = `faq-respuesta-${index}`

            return (
              <Reveal as='li' key={item.q} delay={index * 0.05}>
                <h3>
                  <button
                    type='button'
                    aria-expanded={isOpen}
                    aria-controls={panel}
                    onClick={() => setOpen(isOpen ? -1 : index)}
                    className='flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left text-lg font-semibold text-ink sm:text-xl'
                  >
                    {item.q}
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.4, ease: EASE }}
                      className={cn(
                        'grid size-10 shrink-0 place-items-center rounded-full border transition-colors',
                        isOpen ? 'border-brand bg-brand text-white' : 'border-ink/15 text-ink'
                      )}
                    >
                      <Plus className='size-5' />
                    </motion.span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panel}
                      role='region'
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={reduce ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: EASE }}
                      className='overflow-hidden'
                    >
                      <p className='max-w-2xl pb-7 text-base leading-relaxed text-muted-foreground sm:text-lg'>{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
