import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Backdrop from '@/components/backdrop/pattern'
import NoteContents from '@/components/notes/note-contents'
import ReadingProgress from '@/components/notes/reading-progress'
import { getAdjacent, getAllTopicParams, getSubject, getTopic } from '@/lib/notes'

type Params = { params: Promise<{ subject: string; topic: string }> }

export function generateStaticParams() {
  return getAllTopicParams()
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { subject, topic } = await params
  const t = getTopic(subject, topic)
  if (!t) return {}
  return { title: t.title, description: t.summary }
}

export default async function TopicPage({ params }: Params) {
  const { subject, topic } = await params
  const s = getSubject(subject)
  const t = getTopic(subject, topic)
  if (!s || !t) notFound()

  // The static prefix and suffix let the bundler resolve this to a finite set
  // of modules, so every note is compiled and prerendered at build time.
  const { default: Note } = await import(`@/content/notes/${subject}/${topic}.mdx`)

  const { prev, next } = getAdjacent(subject, topic)

  return (
    <>
      <Backdrop pattern="interference" alpha={0.3} />
      <ReadingProgress />

      {/* Centred in the space the sidebar leaves, not pinned to its edge. */}
      <article className="relative mx-auto max-w-[42rem]">
        <header className="mb-10">
          <p className="caption mb-4 tabular-nums">
            <Link href={`/notes/${s.slug}`} className="transition-colors hover:text-foreground">
              {s.number} {s.title}
            </Link>{' '}
            · {t.number}
          </p>
          <h1 className="font-display text-[length:var(--text-h1)] leading-[1.08]">{t.title}</h1>
          {t.summary && (
            <p className="mt-4 text-[length:var(--text-lede)] text-muted-foreground">{t.summary}</p>
          )}
          {t.updated && <p className="caption mt-6">Updated {t.updated}</p>}
        </header>

        <NoteContents headings={t.headings} />

        {/* The counter in globals.css reads this to number statements 5.2.1,
            5.2.2 and so on. */}
        <div
          className="notes-prose"
          style={{ '--note-number': `'${t.number}'` } as React.CSSProperties}
        >
          <Note />
        </div>

        <nav
          aria-label="Note navigation"
          className="mt-20 grid gap-6 border-t border-border pt-8 sm:grid-cols-2"
        >
          {prev ? (
            <Link href={`/notes/${prev.subject}/${prev.slug}`} className="group">
              <span className="caption tabular-nums">Previous · {prev.number}</span>
              <span className="wght-head mt-1 block font-display text-lg leading-snug transition-colors group-hover:text-accent">
                {prev.title}
              </span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link href={`/notes/${next.subject}/${next.slug}`} className="group sm:text-right">
              <span className="caption tabular-nums">Next · {next.number}</span>
              <span className="wght-head mt-1 block font-display text-lg leading-snug transition-colors group-hover:text-accent">
                {next.title}
              </span>
            </Link>
          )}
        </nav>
      </article>
    </>
  )
}
