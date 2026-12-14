import Image from 'next/image'
import Link from 'next/link'
import { EventFacts, PosterImage } from '@/components/news/event'
import { NewsList } from '@/components/news/news-list'
import { PhotoStrip } from '@/components/sections/blocks'
import { CtaBand } from '@/components/ui/cta-band'
import { PageHero } from '@/components/ui/page-hero'
import { Section, SectionHeading } from '@/components/ui/section'
import { pageMeta } from '@/lib/metadata'
import { news } from '@/lib/news'
import { photos } from '@/lib/photos'
import { formatDate } from '@/lib/utils'

export const metadata = pageMeta(
  'News & Events',
  'Latest news, notices and events from Rama Krishna Public School.',
  '/news-events',
)

export default function Page() {
  const lead = news.find((item) => item.image)!
  const notices = news.filter((item) => !item.image)
  const others = news.filter((item) => item !== lead)

  return (
    <>
      <PageHero
        title="News & Events"
        text="Announcements, newsletters and moments from school life."
        crumbs={[{ label: 'News & Events' }]}
        image={photos.stage.src}
        inset={photos.janmashtami.src}
        variant="overlap"
      />
      <Section className="bg-surface">
        <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
          {lead.poster ? (
            <Link
              href={lead.href}
              className="group grid overflow-hidden bg-navy-dark text-white sm:grid-cols-[minmax(0,2fr)_3fr]"
            >
              <span className="relative block aspect-2/3">
                <PosterImage src={lead.image!} sizes="(min-width:1024px) 25vw, (min-width:640px) 40vw, 100vw" />
              </span>
              <span className="flex flex-col p-6 lg:p-8">
                <span className="text-xs font-bold text-amber-300">
                  Featured {lead.category.toLowerCase()} · {formatDate(lead.date)}
                </span>
                <span className="mt-1 block font-serif text-3xl group-hover:underline">{lead.title}</span>
                {lead.facts ? (
                  <EventFacts facts={lead.facts} light className="mt-5" />
                ) : (
                  <span className="mt-3 text-sm text-white/80">{lead.summary}</span>
                )}
              </span>
            </Link>
          ) : (
            <Link href={lead.href} className="group relative block min-h-96 overflow-hidden text-white">
              <Image
                src={lead.image!}
                alt=""
                fill
                sizes="(min-width:1024px) 60vw, 100vw"
                className="object-cover object-bottom transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-navy-dark via-navy-dark/80 p-6 pt-24">
                <span className="text-xs font-bold text-amber-300">Featured · {formatDate(lead.date)}</span>
                <span className="mt-1 block font-serif text-3xl group-hover:underline">{lead.title}</span>
                <span className="mt-2 line-clamp-2 text-sm text-white/80">{lead.summary}</span>
              </span>
            </Link>
          )}
          <div className="bg-navy p-6 text-white">
            <h2 className="text-2xl">Notice board</h2>
            <ul className="mt-3 divide-y divide-white/15">
              {notices.map((item) => (
                <li key={item.slug}>
                  <Link href={item.href} className="block py-4 hover:underline">
                    <span className="text-xs font-bold text-amber-300">{formatDate(item.date)}</span>
                    <span className="block font-bold">{item.title}</span>
                    <span className="line-clamp-2 text-xs text-white/70">{item.summary}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
      {/* Skipped when it would only repeat the notice board. */}
      {others.some((item) => item.image) && (
        <Section>
          <SectionHeading eyebrow="Latest" title="News and events" />
          <NewsList items={others} />
        </Section>
      )}
      <Section className="pt-0 sm:pt-0 lg:pt-0">
        <PhotoStrip images={[photos.ramgatha, photos.graduation, photos.rampwalk, photos.choir, photos.excursion]} />
      </Section>
      <CtaBand />
    </>
  )
}
