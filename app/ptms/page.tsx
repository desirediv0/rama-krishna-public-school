import { CalendarDays, Clock, Shirt } from '@/components/ui/color-icons'
import { ImageGallery, ImageTextSection } from '@/components/sections/blocks'
import { InfoPage } from '@/components/sections/info-page'
import { TextLink } from '@/components/ui/button'
import { DocumentList } from '@/components/ui/document-list'
import { Section, SectionHeading } from '@/components/ui/section'
import { circulars } from '@/lib/documents'
import { getAlbum } from '@/lib/gallery'
import { pageMeta } from '@/lib/metadata'
import { photos } from '@/lib/photos'

export const metadata = pageMeta('PTMs', 'Parent-Teacher Meeting circulars and highlights.', '/ptms')

const details = [
  { icon: Clock, label: 'Time', value: '9:00 am – 12:00 noon' },
  { icon: Shirt, label: 'Dress', value: 'House uniform, with parents' },
  { icon: CalendarDays, label: 'Purpose', value: 'Progress after the Term I examination' },
]

export default function Page() {
  const album = getAlbum('term-1-ptm')
  const shots = album?.photos.slice(1, 6).map((photo) => ({ src: photo.src, alt: 'Term 1 PTM' })) ?? []
  return (
    <InfoPage
      section="parents"
      path="/ptms"
      title="Parent–Teacher Meetings"
      text="A partnership where we understand, support and inspire every child to grow."
      image={photos.ptm.src}
    >
      <Section className="bg-surface">
        <SectionHeading eyebrow="Schedule" title="Term I PTM, 2026–27" />
        <div className="grid bg-white shadow-sm lg:grid-cols-[16rem_1fr]">
          <p className="flex flex-col items-center justify-center bg-navy p-8 text-white">
            <span className="text-sm font-bold text-amber-300">Saturday</span>
            <span className="font-serif text-8xl leading-none">10</span>
            <span className="font-serif text-2xl">October 2026</span>
          </p>
          <dl className="grid divide-line max-sm:divide-y sm:grid-cols-3 sm:divide-x">
            {details.map(({ icon: Icon, label, value }) => (
              <div key={label} data-reveal className="p-6">
                <Icon aria-hidden className="size-7 text-peacock" />
                <dt className="mt-3 text-xs font-bold text-muted uppercase">{label}</dt>
                <dd className="mt-1 font-serif text-lg text-navy">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>
      <Section>
        <SectionHeading eyebrow="Circular" title="Read or download" />
        <DocumentList documents={circulars} preview />
      </Section>
      {album && (
        <>
          <ImageTextSection eyebrow="Home and school" title="Better together" images={[photos.ptm]} reverse>
            <p>
              We value regular contact with parents and guardians, and regard the home-school partnership as an
              essential part of the education process.
            </p>
            <TextLink href={`/gallery/${album.slug}`}>View all PTM photographs</TextLink>
          </ImageTextSection>
          <Section className="pt-0 sm:pt-0 lg:pt-0">
            <ImageGallery images={shots} />
          </Section>
        </>
      )}
    </InfoPage>
  )
}
