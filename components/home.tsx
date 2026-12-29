'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'
import CircularMenu from '@/components/circular-menu'
import Lately, { type LatelyProps } from '@/components/lately'
import Magnetic from '@/components/magnetic'
import { TypeOnce, TypeCycle } from '@/components/typewriter'
import { useStick } from '@/lib/motion/pointer'

const DISCIPLINES = ['Physics.', 'Film.', 'Mathematics.']

/** Roughly when the name finishes typing, so the disciplines follow it. */
const NAME_DONE = 200 + 'Faheem'.length * 105

export default function Home({ lately }: { lately: LatelyProps }) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLElement>(null)
  const stick = useStick()

  useEffect(() => {
    const el = root.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    gsap.registerPlugin(SplitText)

    // One timeline for the whole entrance. The name and the disciplines type
    // themselves, so the timeline does not touch them: animating opacity
    // underneath a typewriter fights it.
    //
    // Opacity only on the torus. Scaling the container is a second entrance
    // competing with the shader's own assembly, and the transform it leaves
    // behind is a containing block for anything fixed inside it.
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: 'power4.out' } })
        .from('[data-torus]', { opacity: 0, duration: 1.6, clearProps: 'opacity' })
        .from(
          '[data-explore]',
          { opacity: 0, duration: 0.6, clearProps: 'opacity,transform' },
          NAME_DONE / 1000 + 0.5,
        )
        .from(
          '[data-lately]',
          { opacity: 0, y: 14, duration: 0.8, clearProps: 'opacity,transform' },
          NAME_DONE / 1000 + 0.8,
        )
    }, el)

    return () => ctx.revert()
  }, [])

  return (
    <main ref={root} className="flex min-h-[100svh] flex-col">
      <div className="flex flex-1 items-center px-6 pb-16 pt-28 md:px-12 md:pb-0 md:pt-0 lg:px-20">
        {/* Stacks below md. The previous hero was a hard grid-cols-2 with no
            breakpoint, so the torus ran off the left edge of every phone. */}
        <div className="grid w-full grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-8">
          <div
            data-torus
            className="flex select-none items-center justify-center [&>*]:max-w-full"
          >
            <CircularMenu forceOpen={open} />
          </div>

          <div className="flex flex-col items-center text-center md:items-end md:text-right">
            {/* The one place Inter is used. Everything else is Lexend. */}
            <h1
              data-name
              className="name pb-2 text-[length:var(--text-display)] leading-[0.94]"
            >
              <TypeOnce text="Faheem" />
            </h1>

            <p
              data-discipline
              className="mt-1 font-display text-[clamp(1.5rem,3.6vw,2.75rem)] leading-none text-muted-foreground"
            >
              <TypeCycle words={DISCIPLINES} startDelay={NAME_DONE + 320} />
            </p>

            <Magnetic>
              <button
                {...stick}
                data-explore
                onClick={() => setOpen(v => !v)}
                aria-pressed={open}
                aria-label={open ? 'collapse' : 'explore'}
                className="caption mt-8 flex min-h-11 items-center text-foreground/75 transition-colors hover:text-foreground"
              >
                {/* One word rolls up as the other arrives from below. */}
                <span aria-hidden className="grid justify-items-center overflow-hidden md:justify-items-end">
                  {['explore', 'collapse'].map((word, i) => {
                    const shown = open === (i === 1)
                    return (
                      <motion.span
                        key={word}
                        className="col-start-1 row-start-1"
                        initial={false}
                        animate={{ y: shown ? '0%' : i ? '110%' : '-110%', opacity: shown ? 1 : 0 }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      >
                        {word}
                      </motion.span>
                    )
                  })}
                </span>
              </button>
            </Magnetic>
          </div>
        </div>
      </div>

      <Lately {...lately} />
    </main>
  )
}
