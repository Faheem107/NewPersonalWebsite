'use client'

import React, { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'motion/react'
import { useIsomorphicLayoutEffect } from '@/lib/motion/layout-effect'
import { scrollLockedBy, useScrollLock } from '@/lib/motion/scroll-lock'

export type Photo = {
  id: string
  imageUrl: string
  /** width over height, as displayed */
  ratio: number
  /** e.g. "December 2026" */
  caption: string
}

/**
 * The `=w` suffix is lh3's own resize. Leaving it off does not give the
 * original, it gives a 1200px copy, so every request names a width. Past the
 * photograph's own width it returns the 7 MB file, hence the ceiling of 2400.
 *
 * lh3 throttles by referring site and answers 429 once a page asks for a few
 * dozen at once, so every <img> of these sends no referrer.
 */
export function sized(url: string, width: number) {
  return `${url}=w${width}`
}

export function srcSet(url: string, widths: number[]) {
  return widths.map(w => `${sized(url, w)} ${w}w`).join(', ')
}

/** An image that fades in once it has something to show. See .photo in globals.css. */
export function FadeImage(props: React.ComponentProps<'img'>) {
  const [loaded, setLoaded] = useState(false)
  // A cached image can finish before hydration, and then onLoad never fires.
  const ref = useCallback((el: HTMLImageElement | null) => {
    if (el?.complete && el.naturalWidth) setLoaded(true)
  }, [])

  return (
    <img
      alt=""
      decoding="async"
      referrerPolicy="no-referrer"
      draggable={false}
      {...props}
      ref={ref}
      data-loaded={loaded}
      onLoad={() => setLoaded(true)}
      className={`photo ${props.className ?? ''}`}
    />
  )
}

// What the rails above and below the picture take, together with its margin.
const RAILS = '8rem'

function Slide({ photo, distance }: { photo: Photo; distance: number }) {
  // The frame is the largest box of the photograph's own shape that fits, so
  // the whole picture is always in view and nothing moves when it loads.
  const width = `min(94vw, calc((100dvh - ${RAILS}) * ${photo.ratio}))`

  return (
    <div
      data-frame={photo.id}
      className="relative origin-top-left overflow-hidden bg-secondary"
      style={{ width, aspectRatio: photo.ratio }}
    >
      {/* The grid's copy, usually cached already, under the sharp one. */}
      <img
        src={sized(photo.imageUrl, 600)}
        alt=""
        referrerPolicy="no-referrer"
        draggable={false}
        className="absolute inset-0 h-full w-full"
      />
      {distance <= 1 && (
        <FadeImage
          src={sized(photo.imageUrl, 1600)}
          srcSet={srcSet(photo.imageUrl, [1200, 1600, 2048, 2400])}
          sizes={`min(94vw, calc((100vh - ${RAILS}) * ${photo.ratio}))`}
          fetchPriority={distance === 0 ? 'high' : 'low'}
          className="absolute inset-0 h-full w-full"
        />
      )}
    </div>
  )
}

/**
 * One photograph at a time, on a native scroll-snap track.
 *
 * The browser does the moving, so a swipe or a sideways trackpad scroll follows
 * the hand. Every slide exists as an empty box to keep the track's length true;
 * only those near the current one hold images.
 */
export default function PhotoViewer({
  photos,
  start,
  from,
  onClose,
}: {
  photos: Photo[]
  start: number
  /** Where the picture was in the grid, so it can grow out of its own place. */
  from?: DOMRect
  onClose: () => void
}) {
  const [index, setIndex] = useState(start)
  const dialog = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  // Where the track is heading, so quick key presses add up mid-glide.
  const heading = useRef(start)
  const current = useRef(start)

  useScrollLock(true)

  const step = useCallback(
    (by: number) => {
      const el = track.current
      if (!el) return
      const to = Math.max(0, Math.min(photos.length - 1, heading.current + by))
      heading.current = to
      const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      el.scrollTo({ left: to * el.clientWidth, behavior: still ? 'auto' : 'smooth' })
    },
    [photos.length],
  )

  // Open on the chosen photograph, and stay on it when the window changes size.
  useIsomorphicLayoutEffect(() => {
    const el = track.current
    if (!el) return
    const place = () => {
      el.scrollLeft = current.current * el.clientWidth
    }
    place()
    const ro = new ResizeObserver(place)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    const el = track.current
    if (!el) return

    let settle = 0
    const onScroll = () => {
      const at = Math.round(el.scrollLeft / el.clientWidth)
      if (at !== current.current) {
        current.current = at
        setIndex(at)
      }
      window.clearTimeout(settle)
      settle = window.setTimeout(() => {
        heading.current = current.current
      }, 140)
    }

    // A vertical wheel turns one page per gesture. The tail of a trackpad flick
    // keeps firing for up to a second, so it has to go quiet before it counts
    // again, or most of a second has to pass.
    let lastEvent = 0
    let lastTurn = 0
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return
      e.preventDefault()
      const now = performance.now()
      const fresh = now - lastEvent > 140 || now - lastTurn > 900
      lastEvent = now
      if (!fresh || Math.abs(e.deltaY) < 4) return
      lastTurn = now
      step(Math.sign(e.deltaY))
    }

    el.addEventListener('scroll', onScroll, { passive: true })
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => {
      window.clearTimeout(settle)
      el.removeEventListener('scroll', onScroll)
      el.removeEventListener('wheel', onWheel)
    }
  }, [step])

  useIsomorphicLayoutEffect(() => {
    const frame = track.current?.querySelector<HTMLElement>(`[data-frame="${photos[start].id}"]`)
    if (!from || !frame) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const to = frame.getBoundingClientRect()
    const grow = frame.animate(
      [
        {
          transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width})`,
        },
        { transform: 'none' },
      ],
      { duration: 460, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    )
    return () => grow.cancel()
    // Once, on opening.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null
    dialog.current?.focus({ preventScroll: true })
    return () => opener?.focus?.({ preventScroll: true })
  }, [])

  /** Send the picture back to its own place in the grid, and close. */
  const close = () => {
    const { id } = photos[current.current]
    const frame = track.current?.querySelector<HTMLElement>(`[data-frame="${id}"]`)
    const tile = document.querySelector<HTMLElement>(`[data-tile="${id}"]`)
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (frame && tile && !still) {
      let to = tile.getBoundingClientRect()
      // Leafed on past what is on the page: bring its row into view first.
      if (to.bottom < 0 || to.top > window.innerHeight) {
        scrollLockedBy(to.top + to.height / 2 - window.innerHeight / 2)
        to = tile.getBoundingClientRect()
      }
      const at = frame.getBoundingClientRect()
      frame.animate(
        [
          { transform: 'none' },
          {
            transform: `translate(${to.left - at.left}px, ${to.top - at.top}px) scale(${to.width / at.width})`,
          },
        ],
        { duration: 380, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' },
      )
    }
    onClose()
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') close()
    else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') step(1)
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') step(-1)
    else if (e.key === 'Tab') {
      // Keep focus inside the dialog.
      const items = Array.from(
        dialog.current?.querySelectorAll<HTMLElement>('button:not([disabled])') ?? [],
      )
      const at = items.indexOf(document.activeElement as HTMLElement)
      items[(at + (e.shiftKey ? -1 : 1) + items.length) % items.length]?.focus()
    } else return
    e.preventDefault()
  }

  if (typeof document === 'undefined') return null

  const arrow =
    'flex min-h-11 min-w-11 items-center justify-center text-lg text-muted-foreground transition-colors hover:text-foreground disabled:opacity-30'

  return createPortal(
    <motion.div
      ref={dialog}
      role="dialog"
      aria-modal="true"
      aria-label="Photographs"
      tabIndex={-1}
      onKeyDown={onKeyDown}
      className="fixed inset-x-0 top-0 z-[120] bg-background outline-none"
      style={{ height: '100dvh' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.34, ease: 'easeOut' }}
    >
      <div
        ref={track}
        // Lenis cancels wheel events while it is stopped.
        data-lenis-prevent
        className="photo-track flex h-full snap-x snap-mandatory overflow-x-auto overflow-y-hidden overscroll-contain"
      >
        {photos.map((photo, i) => {
          const distance = Math.abs(i - index)
          return (
            <div
              key={photo.id}
              aria-hidden={distance !== 0}
              className="flex h-full w-full shrink-0 snap-center snap-always items-center justify-center"
              // The margin around a picture closes; the picture does not.
              onClick={e => e.target === e.currentTarget && close()}
            >
              {distance <= 2 && <Slide photo={photo} distance={distance} />}
            </div>
          )
        })}
      </div>

      <button
        onClick={close}
        className="caption absolute right-3 flex min-h-11 items-center px-3 transition-colors hover:text-foreground md:right-7"
        style={{ top: 'calc(env(safe-area-inset-top) + 0.375rem)' }}
      >
        Close
      </button>

      <div
        className="pointer-events-none absolute inset-x-0 flex items-center justify-between px-6 md:px-10"
        style={{ bottom: 'calc(env(safe-area-inset-bottom) + 0.375rem)' }}
      >
        <span className="caption">{photos[index].caption}</span>
        <div className="pointer-events-auto flex items-center gap-1">
          <button onClick={() => step(-1)} disabled={index === 0} aria-label="Previous" className={arrow}>
            ←
          </button>
          <span aria-live="polite" className="caption min-w-20 text-center tabular-nums">
            {index + 1} / {photos.length}
          </span>
          <button
            onClick={() => step(1)}
            disabled={index === photos.length - 1}
            aria-label="Next"
            className={arrow}
          >
            →
          </button>
        </div>
      </div>
    </motion.div>,
    document.body,
  )
}
