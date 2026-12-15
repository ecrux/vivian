import { useState, type FormEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowRight, CheckCircle2, Loader2 } from 'lucide-react'

import { EASE, Eyebrow, MaskedHeading, Reveal } from '@/components/motion/reveal'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { getAttribution, trackLead } from '@/lib/analytics'
import { cn } from '@/lib/utils'

const INTERESTS = ['Voluntariado', 'Testigo electoral', 'Difundir en redes', 'Reunión en mi casa']

// Where the form is sent: set VITE_FORM_ENDPOINT (e.g. an n8n or Formspree webhook) to receive sign-ups
const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT as string | undefined

type Status = 'idle' | 'sending' | 'sent' | 'error'

export function Join() {
  const reduce = useReducedMotion()
  const [interests, setInterests] = useState<string[]>(['Voluntariado'])
  const [status, setStatus] = useState<Status>('idle')

  const toggle = (interest: string) =>
    setInterests(current => (current.includes(interest) ? current.filter(item => item !== interest) : [...current, interest]))

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.currentTarget))

    setStatus('sending')

    try {
      if (ENDPOINT) {
        const response = await fetch(ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...data, intereses: interests, ...getAttribution() })
        })

        if (!response.ok) throw new Error(String(response.status))
      } else {
        await new Promise(resolve => setTimeout(resolve, 900))
      }

      trackLead({ form: 'sumate', interests: interests.join(', ') })
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id='sumate' className='relative overflow-hidden py-24 sm:py-32'>
      <div className='mx-auto grid max-w-[1360px] gap-14 px-4 sm:px-6 lg:grid-cols-[1fr_1fr] lg:gap-20 lg:px-10'>
        <div className='relative'>
          <Eyebrow index='05'>Súmate</Eyebrow>
          <MaskedHeading text='Esta campaña la hacemos juntos' accent='juntos' className='text-[clamp(2.4rem,6vw,5rem)] leading-[0.92]' />
          <Reveal delay={0.15} className='mt-8 max-w-md text-lg leading-relaxed text-muted-foreground'>
            Déjanos tus datos y te contamos cómo ayudar desde tu barrio: tocando puertas, cuidando el voto o abriendo tu casa
            para una conversación.
          </Reveal>

          <Reveal delay={0.25} y={50} className='relative mt-12 hidden h-[420px] overflow-hidden rounded-[28px] bg-brand lg:block'>
            <span
              aria-hidden
              className='absolute -top-6 left-6 font-display text-[11rem] leading-none font-black tracking-[-0.05em] text-white/10 uppercase'
            >
              Vivian
            </span>
            <img
              src='/img/vivian-cercana.webp'
              alt='Vivian Baquero sonriendo, con camisa lila'
              width={854}
              height={1213}
              loading='lazy'
              className='absolute right-6 bottom-0 h-[110%] w-auto object-contain object-bottom'
            />
          </Reveal>
        </div>

        <Reveal delay={0.1} className='rounded-[28px] lg:sticky lg:top-24 lg:self-start border border-border bg-white/70 p-6 shadow-[0_30px_80px_-40px_rgb(24_19_31/0.35)] sm:p-10'>
          <AnimatePresence mode='wait' initial={false}>
            {status === 'sent' ? (
              <motion.div
                key='sent'
                initial={reduce ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: EASE }}
                className='flex min-h-[460px] flex-col items-center justify-center text-center'
                role='status'
              >
                <motion.span
                  initial={reduce ? false : { scale: 0, rotate: -90 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
                  className='grid size-20 place-items-center rounded-full bg-brand text-white'
                >
                  <CheckCircle2 className='size-10' />
                </motion.span>
                <h3 className='mt-8 font-display text-3xl font-black tracking-[-0.02em] uppercase'>¡Gracias por sumarte!</h3>
                <p className='mt-3 max-w-sm text-muted-foreground'>
                  Muy pronto alguien del equipo te escribirá por WhatsApp para contarte los siguientes pasos.
                </p>
                <Button variant='outline' className='mt-8' onClick={() => setStatus('idle')}>
                  Inscribir a otra persona
                </Button>
              </motion.div>
            ) : (
              <motion.form
                key='form'
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className='grid gap-5'
              >
                <div className='grid gap-5 sm:grid-cols-2'>
                  <div className='grid gap-2'>
                    <Label htmlFor='nombre'>Nombre completo</Label>
                    <Input id='nombre' name='nombre' autoComplete='name' required placeholder='Tu nombre' />
                  </div>
                  <div className='grid gap-2'>
                    <Label htmlFor='barrio'>Barrio o comuna</Label>
                    <Input id='barrio' name='barrio' required placeholder='¿Dónde vives?' />
                  </div>
                </div>
                <div className='grid gap-5 sm:grid-cols-2'>
                  <div className='grid gap-2'>
                    <Label htmlFor='celular'>Celular / WhatsApp</Label>
                    <Input id='celular' name='celular' type='tel' inputMode='tel' autoComplete='tel' required placeholder='300 000 0000' />
                  </div>
                  <div className='grid gap-2'>
                    <Label htmlFor='correo'>
                      Correo <span className='font-normal text-muted-foreground'>(opcional)</span>
                    </Label>
                    <Input id='correo' name='correo' type='email' autoComplete='email' placeholder='tu@correo.com' />
                  </div>
                </div>

                <fieldset className='grid gap-3'>
                  <legend className='mb-3 text-sm font-medium'>¿Cómo quieres ayudar?</legend>
                  <div className='flex flex-wrap gap-2'>
                    {INTERESTS.map(interest => {
                      const on = interests.includes(interest)

                      return (
                        <button
                          key={interest}
                          type='button'
                          aria-pressed={on}
                          onClick={() => toggle(interest)}
                          className={cn(
                            'h-10 cursor-pointer rounded-full border px-4 text-sm font-medium transition-all duration-300',
                            on ? 'border-brand bg-brand text-white' : 'border-input bg-transparent hover:border-brand/50'
                          )}
                        >
                          {interest}
                        </button>
                      )
                    })}
                  </div>
                </fieldset>

                <label className='flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-muted-foreground'>
                  <input type='checkbox' name='autorizacion' required className='mt-1 size-4 shrink-0 accent-[var(--accent-brand)]' />
                  <span>
                    Autorizo el tratamiento de mis datos personales para recibir información de la campaña, conforme a la Ley 1581
                    de 2012.
                  </span>
                </label>

                {status === 'error' && (
                  <p role='alert' className='text-sm text-destructive'>
                    No pudimos enviar tus datos. Revisa tu conexión e inténtalo de nuevo.
                  </p>
                )}

                <Button type='submit' size='lg' disabled={status === 'sending'} className='group mt-2 w-full sm:w-auto sm:justify-self-start'>
                  {status === 'sending' ? (
                    <>
                      <Loader2 className='animate-spin' /> Enviando…
                    </>
                  ) : (
                    <>
                      Quiero sumarme
                      <ArrowRight className='transition-transform duration-300 group-hover:translate-x-1' />
                    </>
                  )}
                </Button>
              </motion.form>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  )
}
