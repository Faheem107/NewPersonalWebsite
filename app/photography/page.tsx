'use client'

import React, { useCallback, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import Backdrop from '@/components/backdrop/pattern'
import PageHeader from '@/components/page-header'
import PhotoViewer, { FadeImage, sized, srcSet, type Photo } from '@/components/photo-viewer'
import { PHOTOS, monthOf, photoUrl } from '@/content/photos'
import { useHighlight, useStick } from '@/lib/motion/pointer'

const GALLERY: Photo[] = PHOTOS.map(([id, taken, ratio]) => ({
  id,
  imageUrl: photoUrl(id),
  caption: monthOf(taken),
  ratio,
}))

const FILM = {
  imageUrl: 'https://lh3.googleusercontent.com/d/1J8QtfX7sUyyT346qgt8P8gFK4OrC6aOe',
  videoUrl: 'https://www.youtube.com/watch?v=1DDs1A89pIw',
  ratio: 1.775,
}

type Placed = Photo & { index: number }
type Row = { photos: Placed[]; span: number }

/** A row is full once its ratios add up to this. Lower makes taller rows. */
const FULL = 1.7

/**
 * Photographs in date order, split by month and set in rows.
 *
 * Within a row each picture's share of the width is its aspect ratio, which is
 * what makes every one the same height with nothing cropped. `span` is what the
 * row divides its width by: a last row that did not fill keeps to a normal
 * height and leaves the rest of the line empty.
 */
const ISSUES = (() => {
  const issues: { month: string; rows: Row[] }[] = []
  GALLERY.forEach((photo, index) => {
    let issue = issues.at(-1)
    if (issue?.month !== photo.caption) {
      issue = { month: photo.caption, rows: [] }
      issues.push(issue)
    }
    let row = issue.rows.at(-1)
    if (!row || row.span >= FULL) {
      row = { photos: [], span: 0 }
      issue.rows.push(row)
    }
    row.photos.push({ ...photo, index })
    row.span += photo.ratio
  })
  for (const { rows } of issues) for (const row of rows) row.span = Math.max(row.span, FULL)
  return issues
})()

const FILTERS = ['all', 'photography', 'film'] as const
type Filter = (typeof FILTERS)[number]

function FilterLink({
  value,
  active,
  onSelect,
}: {
  value: Filter
  active: boolean
  onSelect: (v: Filter) => void
}) {
  const stick = useStick()
  return (
    <button
      {...stick}
      onClick={() => onSelect(value)}
      data-active={active}
      aria-pressed={active}
      className="wght-link caption"
    >
      {value}
    </button>
  )
}

/** One picture. `share` is the part of the row's width it takes from md up. */
function Tile({
  id,
  imageUrl,
  ratio,
  share,
  eager,
  label,
  onOpen,
}: {
  /** Lets the viewer find the tile again on closing. */
  id?: string
  imageUrl: string
  ratio: number
  share: number
  eager?: boolean
  label: string
  onOpen: (from: DOMRect) => void
}) {
  const highlight = useHighlight()

  return (
    <button
      {...highlight}
      type="button"
      aria-label={label}
      data-tile={id}
      onClick={e => onOpen(e.currentTarget.getBoundingClientRect())}
      className="photo-tile block w-full overflow-hidden bg-secondary md:w-auto md:[flex:var(--ratio)_1_0%]"
      style={{ aspectRatio: ratio, '--ratio': ratio } as React.CSSProperties}
    >
      <FadeImage
        // Before src, or the browser starts on it before learning it is lazy.
        loading={eager ? 'eager' : 'lazy'}
        src={sized(imageUrl, 1200)}
        srcSet={srcSet(imageUrl, [600, 900, 1200, 1600, 2048])}
        sizes={`(max-width: 767px) 100vw, (max-width: 1152px) ${Math.round(share * 95)}vw, ${Math.round(share * 1088)}px`}
        className="h-full w-full"
      />
    </button>
  )
}

export default function PhotographyPage() {
  const [filter, setFilter] = useState<Filter>('all')
  const [open, setOpen] = useState<{ index: number; from: DOMRect } | null>(null)
  const close = useCallback(() => setOpen(null), [])

  return (
    <main className="min-h-[100svh]">
      {/* a halftone screen seen through a lens, which is how the pictures got here */}
      <Backdrop pattern="halftone" />

      <div className="mx-auto w-full max-w-6xl px-6 pb-32 pt-36 md:px-8 md:pt-44">
        <PageHeader
          title="Photography and film"
          lede="Mostly documentary photographs, plus the film work I have been part of. I tend to shoot things that were going to happen anyway."
        />

        <div className="mt-16 flex items-center gap-6 border-t border-border pt-8">
          {FILTERS.map(value => (
            <FilterLink
              key={value}
              value={value}
              active={filter === value}
              onSelect={setFilter}
            />
          ))}
        </div>

        {/* The film sits at the top rather than at its date. It is the only one,
            and the chronology is a claim about the photographs. */}
        {filter !== 'photography' && (
          <section className="mt-12">
            <h2 className="caption mb-4">Film</h2>
            <div className="flex">
              <Tile
                imageUrl={FILM.imageUrl}
                ratio={FILM.ratio}
                share={1}
                eager
                label="Watch Ninaivu on YouTube"
                onOpen={() => window.open(FILM.videoUrl, '_blank', 'noopener,noreferrer')}
              />
            </div>
          </section>
        )}

        {filter !== 'film' &&
          ISSUES.map(({ month, rows }, i) => (
            <section key={month} className={i === 0 ? 'mt-12' : 'mt-20 md:mt-28'}>
              <h2 className="caption mb-4">{month}</h2>
              <div className="flex flex-col gap-3 md:gap-4">
                {rows.map(({ photos, span }) => {
                  const filled = photos.reduce((sum, p) => sum + p.ratio, 0)
                  return (
                    <div key={photos[0].id} className="flex flex-col gap-3 md:flex-row md:gap-4">
                      {photos.map(photo => (
                        <Tile
                          key={photo.id}
                          id={photo.id}
                          imageUrl={photo.imageUrl}
                          ratio={photo.ratio}
                          share={photo.ratio / span}
                          eager={photo.index < 3}
                          label={`Open photograph ${photo.index + 1}, ${month}`}
                          onOpen={from => setOpen({ index: photo.index, from })}
                        />
                      ))}
                      {span > filled && (
                        <div
                          aria-hidden
                          className="hidden md:block"
                          style={{ flex: `${span - filled} 1 0%` }}
                        />
                      )}
                    </div>
                  )
                })}
              </div>
            </section>
          ))}
      </div>

      <AnimatePresence>
        {open && (
          <PhotoViewer photos={GALLERY} start={open.index} from={open.from} onClose={close} />
        )}
      </AnimatePresence>
    </main>
  )
}
