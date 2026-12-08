import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PhotoStrip } from '@/components/sections/blocks'
import { ComingSoon } from '@/components/sections/coming-soon'
import { InfoPage } from '@/components/sections/info-page'
import { Notice, Prose, Section } from '@/components/ui/section'
import { clubs, houses } from '@/lib/content'
import { albums, coverOf, type Album } from '@/lib/gallery'
import { photos } from '@/lib/photos'
import { pageMeta } from '@/lib/metadata'
import { news } from '@/lib/news'
import { activitiesReady, activityLinks } from '@/lib/site'
import { formatDate } from '@/lib/utils'

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <li key={item} className="border-l-4 border-peacock bg-surface p-5 font-serif text-lg text-navy">
          {item}
        </li>
      ))}
    </ul>
  )
}

function Albums({ match }: { match: RegExp }) {
  const found: Album[] = albums.filter((album) => match.test(album.title)).slice(0, 6)
  if (!found.length) return null
  return (
    <>
      <h2 className="mt-12 text-2xl text-navy">From the gallery</h2>
      <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {found.map((album) => (
          <li key={album.slug}>
            <Link href={`/gallery/${album.slug}`} className="group block">
              <span className="relative block aspect-4/3 overflow-hidden">
                <Image
                  src={coverOf(album).src}
                  alt=""
                  fill
                  sizes="(min-width:640px) 24rem, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </span>
              <span className="mt-3 block font-bold text-navy group-hover:underline">{album.title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}

const pages: Record<string, { text: string; body: React.ReactNode }> = {
  'vocational-club': {
    text: 'Weekly club activities at school.',
    body: (
      <>
        <Prose paragraphs={[clubs.vocational]} />
        <Tags items={clubs.list} />
      </>
    ),
  },
  'sports-club': {
    text: 'Sports and games for fitness and teamwork.',
    body: (
      <>
        <Prose paragraphs={[clubs.sportsText]} />
        <Tags items={clubs.sports} />
        <Albums match={/sport|yoga|skat|cricket|taekwondo|badminton|football/i} />
      </>
    ),
  },
  houses: {
    text: 'Our four school houses.',
    body: (
      <>
        <Prose paragraphs={[houses.text]} />
        <Tags items={houses.names.map((name) => `${name} House`)} />
        <Albums match={/house/i} />
      </>
    ),
  },
  'subject-enrichment': {
    text: 'Activities that take learning beyond the textbook.',
    body: (
      <>
        <Notice title="Details coming soon">
          <p>The school will share the subject enrichment activity plan. Some related events are shown below.</p>
        </Notice>
        <Albums match={/essay|debate|presentation|olympiad|science|math/i} />
      </>
    ),
  },
  events: {
    text: 'Recent happenings at school.',
    body: (
      <ul className="divide-y divide-line border border-line">
        {news.slice(0, 15).map((item) => (
          <li key={item.slug}>
            <Link href={item.href} className="block p-5 transition-colors hover:bg-surface">
              <p className="text-xs font-bold text-muted uppercase">
                {item.category} · {formatDate(item.date)}
              </p>
              <p className="mt-1 font-bold text-navy">{item.title}</p>
            </Link>
          </li>
        ))}
      </ul>
    ),
  },
}

const heroes: Record<string, { image: string; variant: 'photo' | 'split' | 'overlap' }> = {
  'vocational-club': { image: photos.art.src, variant: 'split' },
  'sports-club': { image: photos.badminton.src, variant: 'photo' },
  houses: { image: photos.ground.src, variant: 'photo' },
  'subject-enrichment': { image: photos.exhibition.src, variant: 'split' },
  events: { image: photos.ramgatha.src, variant: 'overlap' },
}

type Props = { params: Promise<{ slug: string }> }

const find = (slug: string) => activityLinks.find((link) => link.href === `/activities/${slug}`)

export const dynamicParams = false
export const generateStaticParams = () => Object.keys(pages).map((slug) => ({ slug }))

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const link = find(slug)
  if (!link) return {}
  const meta = pageMeta(link.label, pages[slug].text, link.href)
  return activitiesReady ? meta : { ...meta, robots: { index: false } }
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  const link = find(slug)
  if (!link) notFound()
  if (!activitiesReady) return <ComingSoon />
  return (
    <InfoPage section="activities" path={link.href} title={link.label} text={pages[slug].text} {...heroes[slug]}>
      <Section>{pages[slug].body}</Section>
      <PhotoStrip images={[photos.choir, photos.janmashtami, photos.rampwalk, photos.graduation, photos.excursion]} />
    </InfoPage>
  )
}
