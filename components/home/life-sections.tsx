import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Bus, CalendarDays, Clock, FileText, Mail, MapPin, Phone, Shirt, Users } from '@/components/ui/color-icons'
import { NewsTicker } from '@/components/home/news-ticker'
import { EventFacts, PosterImage } from '@/components/news/event'
import { ButtonLink, TextLink } from '@/components/ui/button'
import { Container, Eyebrow, SectionHeading } from '@/components/ui/section'
import { campusImages } from '@/lib/content'
import { albumBlocks, albums, blocks, coverOf, getAlbum, photoCount } from '@/lib/gallery'
import { news } from '@/lib/news'
import { parentLinks, site, telHref } from '@/lib/site'
import { cn, formatDate } from '@/lib/utils'
import { band, heading } from './styles'

const moments = [
  'ramgatha',
  'janmashtami',
  'graduation-ceremony',
  'trash-to-trend-rampwalk',
  'independence-day',
  'excursions',
  'winter-whizz-wonderland-carnival',
  'grand-parent-s-day',
  'diwali-celeberation',
  'teej-celebration',
  'christmas-celebration',
  'investiture-and-award-ceremony',
].flatMap((slug) => getAlbum(slug) ?? [])

export function SchoolLife() {
  const rows = [moments.slice(0, 6), moments.slice(6)]
  return (
    <section className={`${band} overflow-hidden`}>
      <Container>
        <SectionHeading
          className="mb-6 md:mb-8"
          eyebrow="School life & events"
          title="Festivals, stage, sport and discovery"
          action={<ButtonLink href="/activities/events">All events</ButtonLink>}
        />
      </Container>
      <div className="space-y-3">
        {rows.map((row, index) => (
          <div key={index} className="overflow-x-auto motion-safe:overflow-hidden">
            <ul data-slide={index ? 14 : -14} className="flex w-max gap-3 px-3">
              {row.map((album, position) => (
                <li key={album.slug}>
                  <Link
                    href={`/gallery/${album.slug}`}
                    className={cn(
                      'group relative block h-48 overflow-hidden sm:h-64',
                      position % 3 === 1 ? 'w-44 sm:w-56' : 'w-72 sm:w-[26rem]',
                    )}
                  >
                    <Image
                      src={coverOf(album).src}
                      alt=""
                      fill
                      sizes="26rem"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <span className="absolute inset-x-0 bottom-0 line-clamp-2 bg-linear-to-t from-navy-dark to-transparent p-3 pt-10 font-serif text-white">
                      {album.title}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

const blockImages: Record<string, string> = {
  kilkari: '/images/gallery/graduation-ceremony/14.webp',
  srijan: campusImages['art-craft'].src,
  pragati: campusImages['physics-lab'].src,
  lakshya: campusImages['biology-lab'].src,
}

export function GalleryBlocks() {
  return (
    <section className={`${band} bg-navy-dark text-white`}>
      <Container>
        <SectionHeading
          light
          className="mb-6 md:mb-8"
          eyebrow="School gallery"
          title="Explore by school block"
          text={`${photoCount} photographs from ${albums.length} school events.`}
          action={
            <ButtonLink href="/gallery" variant="light">
              View All Gallery
            </ButtonLink>
          }
        />
        <ul className="grid grid-cols-2 gap-2 sm:gap-3 lg:flex lg:h-[26rem]">
          {blocks.map((block) => (
            <li
              key={block.id}
              data-reveal
              className="h-48 lg:h-full lg:flex-1 lg:transition-[flex-grow] lg:duration-500 lg:hover:grow-[2.2]"
            >
              <Link
                // A block with sorted albums opens filtered to them; the others open the whole gallery.
                href={
                  Object.values(albumBlocks).some((ids) => ids.includes(block.id))
                    ? `/gallery?block=${block.id}#albums`
                    : '/gallery'
                }
                className="group relative block h-full overflow-hidden"
              >
                <Image
                  src={blockImages[block.id]}
                  alt=""
                  fill
                  sizes="(min-width:1024px) 40vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span aria-hidden className="absolute inset-0 bg-linear-to-t from-navy-dark via-navy-dark/20" />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                  <span>
                    <span className="block font-serif text-lg sm:text-2xl">{block.name}</span>
                    <span className="text-xs text-white/75">{block.classes}</span>
                  </span>
                  <ArrowUpRight aria-hidden className="size-6 shrink-0 text-amber-300 max-sm:hidden" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

export function NewsSection() {
  const [lead, ...rest] = news.filter((item) => item.image)
  return (
    <section className={band}>
      <Container>
        <SectionHeading className="mb-6 md:mb-8" eyebrow="News & events" title="What’s happening at school" />
        <div className="grid gap-5 lg:grid-cols-[19rem_1.4fr_1fr]">
          <NewsTicker items={news.slice(0, 10)} />
          <article data-reveal className="group relative min-h-96 overflow-hidden">
            {lead.poster ? (
              <Link href={lead.href} aria-label={lead.title} className="absolute inset-0">
                <PosterImage src={lead.image!} sizes="(min-width:1024px) 40vw, 100vw" />
              </Link>
            ) : (
              <>
                <Image
                  src={lead.image!}
                  alt=""
                  fill
                  sizes="(min-width:1024px) 40vw, 100vw"
                  className="object-cover object-bottom transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-navy-dark via-navy-dark/30 p-6 text-white">
                  <p className="text-xs font-bold text-amber-300">{formatDate(lead.date)}</p>
                  <h3 className="mt-1 text-2xl">
                    <Link href={lead.href} className="after:absolute after:inset-0">
                      {lead.title}
                    </Link>
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-white/80">{lead.summary}</p>
                </div>
              </>
            )}
          </article>
          {rest.length === 0 ? (
            // With no other stories, this column gives the details of the featured one.
            <div data-reveal className="flex flex-col border border-line bg-white p-6">
              <p className="text-xs font-bold text-peacock">
                {lead.category} · {formatDate(lead.date)}
              </p>
              <h3 className="mt-2 font-serif text-2xl leading-snug text-navy">{lead.title}</h3>
              {lead.facts ? (
                <EventFacts facts={lead.facts} className="mt-4" />
              ) : (
                <p className="mt-3 text-sm text-muted">{lead.summary}</p>
              )}
              <TextLink href={lead.href} className="mt-6 self-start">
                View details
              </TextLink>
            </div>
          ) : (
            <ul className="grid content-between gap-3">
              {rest.slice(0, 4).map((item) => (
                <li key={item.slug} data-reveal>
                  <Link href={item.href} className="group flex gap-4 border-b border-line pb-3">
                    <span className="relative size-24 shrink-0 overflow-hidden">
                      <Image
                        src={item.image!}
                        alt=""
                        fill
                        sizes="6rem"
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </span>
                    <span className="min-w-0">
                      <span className="text-[11px] font-bold text-peacock">{formatDate(item.date)}</span>
                      <span className="line-clamp-2 font-serif leading-snug text-navy group-hover:underline">
                        {item.title}
                      </span>
                      <span className="line-clamp-2 text-xs text-muted">{item.summary}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Container>
    </section>
  )
}

export function AdmissionBanner() {
  return (
    <section className="relative isolate overflow-hidden text-center text-white">
      <div data-parallax="8" className="absolute inset-x-0 -inset-y-16 -z-20">
        <Image src="/images/gallery/janmashtami/10.webp" alt="" fill sizes="100vw" className="object-cover" />
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-navy/85" />
      <Container className="py-14 lg:py-20">
        <div data-reveal>
          <p className="text-xs font-extrabold tracking-[0.3em] text-amber-300 uppercase">Join our school family</p>
          <h2 className="mt-3 text-4xl sm:text-6xl">Admission Open {site.session}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-white/85 sm:text-lg">
            Bal Vatika onwards. No admission charges and no annual charges — pay only composite fees.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href="/admission-form" variant="light">
              Apply Now
            </ButtonLink>
            <ButtonLink href="/admission-enquiry" variant="ghostLight">
              Enquiry
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  )
}

const parentIcons = [FileText, Users, Clock, CalendarDays, Bus, Shirt]

export function ParentZone() {
  return (
    <section className="bg-surface py-8 lg:py-12">
      <Container className="grid items-center gap-6 lg:grid-cols-[15rem_1fr]">
        <div>
          <Eyebrow>For parents</Eyebrow>
          <h2 className={heading}>Parent Zone</h2>
        </div>
        <ul className="grid gap-px border border-line bg-line sm:grid-cols-2 md:grid-cols-3">
          {parentLinks.map((link, index) => {
            const Icon = parentIcons[index]
            return (
              <li key={link.href} data-reveal>
                <Link
                  href={link.href}
                  className="group flex h-full items-center gap-4 bg-white p-4 text-sm font-bold text-navy transition-colors hover:bg-navy hover:text-white"
                >
                  <Icon aria-hidden className="size-6 shrink-0 text-peacock group-hover:text-amber-300" />
                  {link.label}
                  <ArrowUpRight aria-hidden className="ml-auto size-4 shrink-0" />
                </Link>
              </li>
            )
          })}
        </ul>
      </Container>
    </section>
  )
}

export function VisitUs() {
  return (
    <section className="grid lg:grid-cols-[1fr_1.3fr]">
      <div className="px-5 py-10 sm:px-10 lg:py-14 xl:pl-24">
        <div data-reveal>
          <Eyebrow>Contact us</Eyebrow>
          <h2 className={heading}>Visit our school</h2>
        </div>
        <address className="mt-6 space-y-4 text-sm not-italic">
          <p className="flex gap-3">
            <MapPin aria-hidden className="size-5 shrink-0 text-peacock" /> {site.address}
          </p>
          {site.phones.map((phone) => (
            <a key={phone} href={telHref(phone)} className="flex gap-3 font-bold text-navy hover:underline">
              <Phone aria-hidden className="size-5 shrink-0 text-peacock" /> {phone}
            </a>
          ))}
          <a href={`mailto:${site.email}`} className="flex gap-3 break-all hover:underline">
            <Mail aria-hidden className="size-5 shrink-0 text-peacock" /> {site.email}
          </a>
          <p className="flex gap-3">
            <Clock aria-hidden className="size-5 shrink-0 text-peacock" /> {site.officeHours}
          </p>
        </address>
        <ButtonLink href="/contact" className="mt-6">
          Send us a message
        </ButtonLink>
      </div>
      <iframe
        title="Map showing Rama Krishna Public School"
        src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-80 w-full border-0 lg:h-full"
      />
    </section>
  )
}
