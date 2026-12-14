import { admissionNotice } from './content'
import { site } from './site'

export type NewsItem = {
  slug: string
  title: string
  date: string
  category: 'Admission' | 'Circular' | 'Newsletter' | 'Event'
  summary: string
  body: string[]
  image?: string
  /** The image is a poster with its own text, so it is always shown whole, never cropped. */
  poster?: boolean
  /** Key details of an event, shown as a list beside the poster. */
  facts?: [label: string, value: string][]
  href: string
  gallery?: string
}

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
    href: '/curriculum',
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

const events: NewsItem[] = [
  {
    slug: 'little-star-christmas-gala-2026',
    title: 'Little Star Christmas Gala – The Baby Show 2026',
    date: '2026-12-25',
    category: 'Event',
    summary:
      'A Christmas baby show for children aged 2 to 6 years, with gifts, surprises, games and activities. Friday 25 December, 11:00 AM to 2:00 PM, at the school.',
    body: [
      'Rama Krishna Public School presents the Little Star Christmas Gala – The Baby Show 2026, a Christmas Day celebration for children aged 2 to 6 years.',
      'The little ones can look forward to gifts and surprises, along with exciting games and activities.',
    ],
    image: '/images/news/christmas-gala-2026.webp',
    poster: true,
    facts: [
      ['Date', 'Friday, 25 December 2026'],
      ['Time', '11:00 AM – 2:00 PM'],
      ['Age group', '2–6 years'],
      ['Venue', `Rama Krishna Public School, ${site.address}`],
      ['Contact', `${site.phones[0]} · ${site.email}`],
    ],
    href: '/news-events/little-star-christmas-gala-2026',
  },
]

export const news = [...notices, ...events].sort((a, b) => b.date.localeCompare(a.date))
export const newsDetails = news.filter((item) => item.href === `/news-events/${item.slug}`)
