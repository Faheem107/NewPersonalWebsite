'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { FadeImage, sized } from '@/components/photo-viewer'
import { useHighlight } from '@/lib/motion/pointer'

export type LatelyProps = {
  photos: string[]
  month: string
  note: { title: string; href: string }
  thought: { title: string; href: string }
}

/** Recent photographs, dissolving one into the next. */
function Turning({ photos }: { photos: string[] }) {
  const [at, setAt] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setInterval(() => {
      if (!document.hidden) setAt(n => (n + 1) % photos.length)
    }, 4200)
    return () => window.clearInterval(id)
  }, [photos.length])

  return (
    <span aria-hidden className="relative block h-14 w-20 shrink-0 overflow-hidden bg-secondary">
      {photos.map((url, i) => (
        <span
          key={url}
          className="absolute inset-0 transition-opacity duration-1000"
          style={{ opacity: i === at ? 1 : 0 }}
        >
          <FadeImage src={sized(url, 240)} className="h-full w-full object-cover" />
        </span>
      ))}
    </span>
  )
}

function Cell({
  href,
  section,
  title,
  children,
}: {
  href: string
  section: string
  title: string
  children?: React.ReactNode
}) {
  const highlight = useHighlight()
  return (
    <Link {...highlight} href={href} className="group flex min-h-14 items-center gap-4">
      {children}
      <span>
        <span className="caption block">{section}</span>
        <span className="wght-head mt-1 block font-display text-[0.9375rem] leading-snug transition-colors group-hover:text-accent">
          {title}
        </span>
      </span>
    </Link>
  )
}

export default function Lately({ photos, month, note, thought }: LatelyProps) {
  return (
    <section
      data-lately
      aria-label="Lately"
      className="mx-6 mb-8 grid gap-6 border-t border-border pt-6 md:mx-12 md:grid-cols-3 md:gap-10 lg:mx-20"
    >
      <Cell href="/photography" section="Photographs" title={month}>
        <Turning photos={photos} />
      </Cell>
      <Cell href={note.href} section="Notes" title={note.title} />
      <Cell href={thought.href} section="Thoughts" title={thought.title} />
    </section>
  )
}
