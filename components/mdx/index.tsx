import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { slugify } from '@/lib/slug'
import Gloss from '@/components/gloss'
import Plot from '@/components/mdx/plot'

export { default as Plot } from '@/components/mdx/plot'
export { default as Gloss } from '@/components/gloss'

/**
 * The note vocabulary. One set, shared by every note, using the same device as
 * the rest of the site: a caps label in the left rail, prose in the field.
 */

/** Results that are asserted, as opposed to remarks about them. */
const FORMAL = new Set(['Definition', 'Theorem', 'Lemma', 'Corollary', 'Property', 'Result'])

/**
 * A stated result, headed "Theorem 5.2.1 (Spectral theorem)".
 *
 * The number is a CSS counter over the note's own number, so inserting a
 * statement renumbers the rest. Formal results sit on a tinted field; examples
 * and consequences carry the same heading on plain paper.
 */
export function Statement({
  kind = 'Definition',
  title,
  children,
}: {
  kind?: string
  title?: string
  children: ReactNode
}) {
  return (
    <section
      // The id comes from the same slugify the index uses, so search can
      // deep-link to a statement and the two always agree.
      id={title ? slugify(title) : undefined}
      data-formal={FORMAL.has(kind)}
      className="stmt scroll-mt-28"
    >
      <p className="stmt-head">
        <span className="stmt-kind">{kind}</span>
        {title && <span className="stmt-title"> ({title})</span>}
      </p>
      {children}
    </section>
  )
}

export const Definition = (p: { title?: string; children: ReactNode }) => (
  <Statement kind="Definition" {...p} />
)
export const Theorem = (p: { title?: string; children: ReactNode }) => (
  <Statement kind="Theorem" {...p} />
)

/** Opens with a run-in "Proof." and closes with a tombstone, both from CSS. */
export const Proof = (p: { children: ReactNode }) => <div className="proof">{p.children}</div>

/** An aside. Sits in the margin on wide screens, inline on narrow ones. */
export function Aside({ children }: { children: ReactNode }) {
  return (
    <aside className="my-7 border-l border-border py-1 pl-5 text-[0.9375rem] italic text-muted-foreground [&>p:last-child]:mb-0 [&>p]:mb-2 xl:absolute xl:-right-4 xl:w-56 xl:translate-x-full xl:border-l-0 xl:pl-0 xl:not-italic">
      {children}
    </aside>
  )
}

/**
 * A figure with a plate caption.
 *
 * Scientific plots arrive with white backgrounds, which glare on a dark page.
 * `tone="invert"` flips luminance and rotates hue back, so a line plot reads
 * light-on-dark with its curve colours intact. `tone="keep"` is for images
 * where that would be wrong, such as photographs and colour-mapped renders.
 */
export function Figure({
  src,
  alt,
  width,
  height,
  n,
  tone = 'invert',
  children,
}: {
  src: string
  alt: string
  width: number
  height: number
  n?: number | string
  tone?: 'invert' | 'keep'
  children?: ReactNode
}) {
  return (
    <figure className="my-10">
      <div className="plate overflow-hidden p-3">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes="(max-width: 768px) 100vw, 720px"
          className={`h-auto w-full rounded-md ${
            tone === 'invert' ? 'dark:[filter:invert(1)_hue-rotate(180deg)_brightness(0.95)]' : 'dark:brightness-[0.82]'
          }`}
        />
      </div>
      {(n || children) && (
        <figcaption className="mt-3 grid gap-x-4 md:grid-cols-[4rem_1fr]">
          {n ? <span className="caption md:text-right">Fig. {n}</span> : <span />}
          <span className="text-[0.875rem] leading-relaxed text-muted-foreground">{children}</span>
        </figcaption>
      )}
    </figure>
  )
}

/** Preformatted ASCII diagrams, which several of the existing notes rely on. */
export function Diagram({ children, caption }: { children: ReactNode; caption?: string }) {
  return (
    <figure className="my-9">
      <div className="plate overflow-x-auto p-5">
        <pre className="font-mono text-[0.6875rem] leading-[1.6] text-muted-foreground">
          {children}
        </pre>
      </div>
      {caption && <figcaption className="caption mt-3">{caption}</figcaption>}
    </figure>
  )
}

/** Baseline element mapping for MDX prose. */
export const mdxComponents = {
  h2: (p: React.ComponentProps<'h2'>) => (
    <h2
      {...p}
      className="wght-head mb-4 mt-14 scroll-mt-28 font-display text-[length:var(--text-h2)]"
    />
  ),
  h3: (p: React.ComponentProps<'h3'>) => (
    <h3
      {...p}
      className="wght-head mb-3 mt-10 scroll-mt-28 font-display text-[length:var(--text-h3)]"
    />
  ),
  p: (p: React.ComponentProps<'p'>) => <p {...p} className="mb-5" />,
  ul: (p: React.ComponentProps<'ul'>) => (
    <ul {...p} className="mb-5 list-disc space-y-2 pl-5 marker:text-muted-foreground" />
  ),
  ol: (p: React.ComponentProps<'ol'>) => (
    <ol
      {...p}
      className="mb-5 list-decimal space-y-2 pl-5 tabular-nums marker:text-muted-foreground"
    />
  ),
  li: (p: React.ComponentProps<'li'>) => <li {...p} className="pl-1" />,
  blockquote: (p: React.ComponentProps<'blockquote'>) => (
    <blockquote
      {...p}
      className="my-7 border-l border-border pl-5 italic text-muted-foreground"
    />
  ),
  hr: () => <hr className="my-12 border-border" />,
  strong: (p: React.ComponentProps<'strong'>) => (
    <strong {...p} className="text-foreground" style={{ fontVariationSettings: "'wght' 620" }} />
  ),
  code: (p: React.ComponentProps<'code'>) => (
    <code {...p} className="rounded bg-secondary px-1.5 py-0.5 font-mono text-[0.875em]" />
  ),
  pre: (p: React.ComponentProps<'pre'>) => (
    <pre {...p} className="plate my-7 overflow-x-auto p-5 font-mono text-[0.8125rem]" />
  ),
  a: ({ href = '', ...p }: React.ComponentProps<'a'>) =>
    href.startsWith('/') ? (
      <Link href={href} {...p} className="rule-link text-accent" />
    ) : (
      <a
        href={href}
        {...p}
        target="_blank"
        rel="noopener noreferrer"
        className="rule-link text-accent"
      />
    ),
  table: (p: React.ComponentProps<'table'>) => (
    <div className="my-8 overflow-x-auto">
      <table {...p} className="w-full border-collapse text-[0.9375rem]" />
    </div>
  ),
  th: (p: React.ComponentProps<'th'>) => (
    <th {...p} className="caption border-b border-foreground/30 px-3 py-2 text-left" />
  ),
  td: (p: React.ComponentProps<'td'>) => (
    <td {...p} className="border-b border-border px-3 py-2" />
  ),
  Figure,
  Plot,
  Diagram,
  Aside,
  // <Gloss entryKey="poisson">a Poisson process</Gloss> inside a note, for a
  // term that wants a sentence rather than its own <Definition>.
  Gloss,
  Statement,
  Definition,
  Theorem,
  Proof,
}
