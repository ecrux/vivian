import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'

import { cn } from '@/lib/utils'

export const EASE = [0.16, 1, 0.3, 1] as const

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  as?: 'div' | 'li' | 'p' | 'h2' | 'span'
}

/** Fades and lifts its content into place once, the first time it scrolls into view */
export function Reveal({ children, className, delay = 0, y = 28, as = 'div' }: RevealProps) {
  const reduce = useReducedMotion()
  const Tag = motion[as]

  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </Tag>
  )
}

/** A display heading whose words rise out of a mask one after another */
export function MaskedHeading({
  text,
  className,
  accent,
  accentClassName = 'text-brand'
}: {
  text: string
  className?: string
  accent?: string
  accentClassName?: string
}) {
  const reduce = useReducedMotion()
  const words = text.split(' ')

  // The trigger sits on the heading: each word starts clipped by its mask, so it would never count as in view
  return (
    <motion.h2
      className={cn('font-display font-black tracking-[-0.03em] uppercase', className)}
      aria-label={text}
      initial={reduce ? false : 'hidden'}
      whileInView='shown'
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
    >
      {words.map((word, index) => (
        <span key={`${word}-${index}`} aria-hidden className='-mt-[0.14em] inline-block overflow-hidden pt-[0.14em] pr-[0.22em] align-bottom'>
          <motion.span
            className={cn('inline-block', word === accent && accentClassName)}
            variants={{ hidden: { y: '105%' }, shown: { y: '0%' } }}
            transition={{ duration: 0.9, delay: index * 0.06, ease: EASE }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </motion.h2>
  )
}

/** Small uppercase label with a rule, used above every section heading */
export function Eyebrow({ index, children, tone = 'light' }: { index: string; children: ReactNode; tone?: 'light' | 'dark' }) {
  const dark = tone === 'dark'

  return (
    <Reveal
      className={cn(
        'mb-6 flex items-center gap-3 font-mono text-xs tracking-[0.2em] uppercase',
        dark ? 'text-page/60' : 'text-muted-foreground'
      )}
    >
      <span className={dark ? 'text-brand-soft' : 'text-brand'}>{index}</span>
      <span aria-hidden className={cn('h-px w-10', dark ? 'bg-page/30' : 'bg-foreground/25')} />
      <span>{children}</span>
    </Reveal>
  )
}
