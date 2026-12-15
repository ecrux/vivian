import { motion, useReducedMotion } from 'motion/react'

const WORDS = ['Escuchar', 'Cuidar', 'Cumplir', 'Villavicencio', 'Concejo 2027', 'Vivian Baquero']

/** An ink band with the campaign's three verbs running across it */
export function Marquee() {
  const reduce = useReducedMotion()
  const row = [...WORDS, ...WORDS]

  return (
    <div aria-hidden className='relative overflow-hidden bg-ink py-5 text-page select-none'>
      <motion.div
        className='flex w-max gap-10 whitespace-nowrap'
        animate={reduce ? undefined : { x: ['0%', '-50%'] }}
        transition={{ duration: 28, ease: 'linear', repeat: Infinity }}
      >
        {[...row, ...row].map((word, index) => (
          <span key={index} className='flex items-center gap-10 font-display text-3xl font-black tracking-[-0.02em] uppercase sm:text-5xl'>
            {word}
            <span className='inline-block size-3 rounded-full bg-brand sm:size-4' />
          </span>
        ))}
      </motion.div>
    </div>
  )
}
