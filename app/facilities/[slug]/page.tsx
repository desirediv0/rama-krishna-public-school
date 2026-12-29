import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ImageTextSection, PhotoStrip } from '@/components/sections/blocks'
import { ComingSoon } from '@/components/sections/coming-soon'
import { FacilityCard } from '@/components/sections/facility-card'
import { InfoPage } from '@/components/sections/info-page'
import { ButtonLink } from '@/components/ui/button'
import { Eyebrow, Section, SectionHeading } from '@/components/ui/section'
import { facilities } from '@/lib/facilities'
import { facilityCovers, facilityDetails } from '@/lib/facility-details'
import { pageMeta } from '@/lib/metadata'
import { photos } from '@/lib/photos'
import { facilitiesReady, facilityLinks, site } from '@/lib/site'

type Props = { params: Promise<{ slug: string }> }

const find = (slug: string) => facilities.find((item) => item.slug === slug)

export const dynamicParams = false
export const generateStaticParams = () => facilities.map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: Props) {
  const item = find((await params).slug)
  if (!item) return {}
  return pageMeta(item.name, `${item.name} at ${site.name}, Sector 69 Gurugram.`, `/facilities/${item.slug}`)
}

export default async function Page({ params }: Props) {
  const item = find((await params).slug)
  if (!item) notFound()
  if (!facilitiesReady) return <ComingSoon />

  const { slug, name, icon: Icon, text } = item
  const image = item.image?.src ?? facilityCovers[slug]
  const { tagline, points } = facilityDetails[slug]
  const others = facilities.filter((other) => other.slug !== slug)
  const start = facilities.indexOf(item) % others.length
  const related = [...others.slice(start), ...others.slice(0, start)].slice(0, 3)

  return (
    <InfoPage
      section="facilities"
      path={`/facilities/${slug}`}
      title={name}
      text={tagline}
      image={image}
      variant={image ? 'split' : 'band'}
    >
      {image ? (
        <ImageTextSection eyebrow="About this facility" title={name} images={[{ src: image, alt: name }]} reverse>
          <p>{text}</p>
          <ButtonLink href="/contact">Plan a visit</ButtonLink>
        </ImageTextSection>
      ) : (
        <Section>
          <div className="grid items-center gap-8 lg:grid-cols-[20rem_1fr]">
            <div className="grid aspect-square place-items-center bg-navy">
              <Icon aria-hidden className="size-28 text-amber-300" />
            </div>
            <div data-reveal>
              <Eyebrow>About this facility</Eyebrow>
              <h2 className="mt-3 text-3xl text-navy sm:text-4xl">{name}</h2>
              <p className="mt-4 max-w-2xl leading-8 text-ink/80 sm:text-lg">{text}</p>
              <p className="mt-2 text-sm text-muted">Photographs will be added soon.</p>
              <ButtonLink href="/contact" className="mt-6">
                Plan a visit
              </ButtonLink>
            </div>
          </div>
        </Section>
      )}
      <Section className="bg-navy text-white">
        <SectionHeading light eyebrow="Highlights" title="What it offers our students" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {points.map(([title, body], index) => (
            <li key={title} data-reveal className="border-t-4 border-amber-300 bg-white/10 p-6">
              <p className="font-serif text-3xl text-amber-300">0{index + 1}</p>
              <h3 className="mt-3 text-xl">{title}</h3>
              <p className="mt-2 text-sm leading-7 text-white/75">{body}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section className="bg-surface">
        <SectionHeading eyebrow="Explore more" title="Other facilities" />
        <ul className="grid gap-6 sm:grid-cols-3">
          {related.map((other) => (
            <li key={other.slug}>
              <FacilityCard item={other} />
            </li>
          ))}
        </ul>
        <ul className="mt-8 flex flex-wrap gap-2">
          {facilityLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="block border border-line bg-white px-3 py-2 text-xs font-bold text-navy hover:border-navy"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <PhotoStrip images={[photos.courtyard, photos.ground, photos.exhibition, photos.choir, photos.plants]} />
    </InfoPage>
  )
}
