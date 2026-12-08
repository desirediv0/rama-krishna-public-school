import { admissionNotice } from './content'
import { albums, coverOf } from './gallery'

export type NewsItem = {
  slug: string
  title: string
  date: string
  category: 'Admission' | 'Circular' | 'Newsletter' | 'Event'
  summary: string
  body: string[]
  image?: string
  href: string
  gallery?: string
}

const paragraphs = (text: string) =>
  text
    .split(/\r?\n+/)
    .map((line) => line.trim())
    .filter(Boolean)

const notices: NewsItem[] = [
  {
    slug: 'admissions-2027-28',
    title: 'Admissions Open for Session 2027–28',
    date: '2026-11-02',
    category: 'Admission',
    summary: admissionNotice,
    body: [admissionNotice],
    href: '/admission-process',
  },
  {
    slug: 'term-1-ptm-circular',
    title: 'Term 1 PTM Circular',
    date: '2026-10-07',
    category: 'Circular',
    summary: 'Parent-Teacher Meeting for Term I examination 2026–27, on Saturday 10 October 2026.',
    body: [],
    href: '/circulars-notices',
  },
  {
    slug: 'pragati-varta-2-0',
    title: 'PRAGATI वार्ता 2.0',
    date: '2025-05-03',
    category: 'Newsletter',
    summary: 'April month newsletter.',
    body: ['April month newsletter.'],
    href: '/news-events/pragati-varta-2-0',
  },
]

const events: NewsItem[] = albums.slice(0, 18).map((album) => {
  // The old site repeats the Jal Shakti text on the Essay Writing album; use it only once.
  const body = paragraphs(album.slug === 'essay-writing' ? '' : album.description)
  return {
    slug: album.slug,
    title: album.title,
    date: album.published,
    category: 'Event',
    summary: body.slice(0, 2).join(' ') || `Photographs from ${album.title} (${album.photos.length} photos).`,
    body,
    image: coverOf(album)?.src,
    href: body.length ? `/news-events/${album.slug}` : `/gallery/${album.slug}`,
    gallery: album.slug,
  }
})

export const news = [...notices, ...events].sort((a, b) => b.date.localeCompare(a.date))
export const newsDetails = news.filter((item) => item.href === `/news-events/${item.slug}`)
