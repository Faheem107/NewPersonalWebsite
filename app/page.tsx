import Home from '@/components/home'
import { PHOTOS, monthOf, photoUrl } from '@/content/photos'
import { THOUGHTS } from '@/content/thoughts'
import { getSubjects } from '@/lib/notes'

/** The strip under the hero comes from the content itself, so it is never stale. */
export default function Page() {
  // `updated` is a month, so several notes tie; the first in reading order wins.
  const note = getSubjects()
    .flatMap(s => s.topics)
    .reduce((a, b) => (Date.parse(`1 ${b.updated}`) > Date.parse(`1 ${a.updated}`) ? b : a))

  return (
    <Home
      lately={{
        photos: PHOTOS.slice(0, 40).filter((_, i) => i % 8 === 3).map(([id]) => photoUrl(id)),
        month: monthOf(PHOTOS[0][1]),
        note: { title: note.title, href: `/notes/${note.subject}/${note.slug}` },
        thought: { title: THOUGHTS[0].title, href: `/thoughts#${THOUGHTS[0].id}` },
      }}
    />
  )
}
