import Image from 'next/image'
import { ImageGallery } from '@/components/sections/blocks'
import { InfoPage } from '@/components/sections/info-page'
import { ButtonLink } from '@/components/ui/button'
import { Eyebrow, Section, SectionHeading } from '@/components/ui/section'
import { aboutCampus, logo, vision } from '@/lib/content'
import { pageDocuments } from '@/lib/documents'
import { pageMeta } from '@/lib/metadata'
import { photos } from '@/lib/photos'
import { site } from '@/lib/site'

export const metadata = pageMeta(
  'Prospectus',
  `Request the Rama Krishna Public School prospectus for ${site.session}.`,
  '/prospectus',
)

export default function Page() {
  return (
    <InfoPage section="admission" path="/prospectus" title="Prospectus" text={`Admission Open ${site.session}`}>
      <Section className="bg-surface">
        <div className="grid items-center gap-10 md:grid-cols-[22rem_1fr] lg:gap-16">
          <div className="mx-auto flex aspect-3/4 w-full max-w-88 -rotate-2 flex-col items-center bg-navy p-6 text-center text-white shadow-2xl transition-transform duration-500 hover:rotate-0">
            <span className="bg-white p-2">
              <Image src={logo.src} alt="" width={logo.width} height={logo.height} className="h-20 w-auto" />
            </span>
            <p className="mt-4 font-serif text-2xl">Rama Krishna Public School</p>
            <div className="relative my-5 w-full flex-1">
              <Image src={photos.building.src} alt="" fill sizes="22rem" className="object-cover" />
            </div>
            <p className="text-xs font-bold tracking-[0.2em] text-amber-300 uppercase">Admissions {site.session}</p>
          </div>
          <div data-reveal>
            <Eyebrow>School prospectus</Eyebrow>
            <h2 className="mt-3 text-3xl text-navy sm:text-4xl">Get to know the school</h2>
            <p className="mt-4 leading-8 text-ink/80 sm:text-lg">{aboutCampus[0]}</p>
            <p className="mt-4 border-l-4 border-peacock pl-5 leading-7 text-ink/80 italic sm:text-lg">{vision}</p>
            {!pageDocuments['/prospectus'] && (
              <p className="mt-4 text-sm text-muted">
                The downloadable prospectus is not online yet. The admissions office will share it on request.
              </p>
            )}
            <ButtonLink href="/admission-enquiry" className="mt-6">
              Request prospectus
            </ButtonLink>
          </div>
        </div>
      </Section>
      <Section>
        <SectionHeading eyebrow="A glimpse inside" title="What your child will find here" />
        <ImageGallery images={[photos.smartClass, photos.biology, photos.art, photos.music, photos.badminton]} />
      </Section>
    </InfoPage>
  )
}
