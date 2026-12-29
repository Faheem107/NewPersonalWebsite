import type { Heading } from '@/lib/notes'

type Section = Heading & { results: Heading[] }

/** Sections in order, each with the named results stated inside it. */
function outline(headings: Heading[]) {
  const loose: Heading[] = []
  const sections: Section[] = []
  for (const h of headings) {
    if (!h.statement) sections.push({ ...h, results: [] })
    else (sections.at(-1)?.results ?? loose).push(h)
  }
  return { loose, sections }
}

function Entry({ heading, nested }: { heading: Heading; nested?: boolean }) {
  return (
    <a
      href={`#${heading.id}`}
      className={`wght-link block py-[3px] leading-snug ${
        nested ? 'pl-5 text-[0.875rem]' : 'text-[0.9375rem]'
      }`}
    >
      {heading.text}
    </a>
  )
}

/** What the note covers, before it starts. Plain anchors, so it works as text. */
export default function NoteContents({ headings }: { headings: Heading[] }) {
  if (headings.length < 3) return null
  const { loose, sections } = outline(headings)

  return (
    <nav aria-label="In this note" className="mb-12 border-y border-border py-6">
      <p className="caption mb-3">In this note</p>
      <ol className="gap-x-10 sm:columns-2">
        {loose.map(h => (
          <li key={h.id} className="break-inside-avoid">
            <Entry heading={h} />
          </li>
        ))}
        {sections.map(section => (
          <li key={section.id} className="break-inside-avoid">
            <Entry heading={section} />
            {section.results.length > 0 && (
              <ol>
                {section.results.map(h => (
                  <li key={h.id}>
                    <Entry heading={h} nested />
                  </li>
                ))}
              </ol>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
