import { AnimatedImage, ImageTextSection, PhotoStrip, QuoteBand } from '@/components/sections/blocks'
import { InfoPage } from '@/components/sections/info-page'
import { Section, SectionHeading } from '@/components/ui/section'
import { founders, mission, vision } from '@/lib/content'
import { pageMeta } from '@/lib/metadata'
import { photos } from '@/lib/photos'
import { cn } from '@/lib/utils'

export const metadata = pageMeta(
  'Our Founder',
  'Remembering Late Smt. Ramkala Davi (Rama) and Late Shri Balbir Singh.',
  '/our-founder',
  founders[0].image.src,
)

export default function Page() {
  return (
    <InfoPage
      section="campus"
      path="/our-founder"
      title="Our Founder"
      text="With gratitude to those whose names and values the school carries forward."
      image={photos.courtyard.src}
    >
      <Section className="bg-navy-dark text-white">
        <SectionHeading center light eyebrow="In remembrance" title="Our founders" />
        <ul className="mx-auto grid max-w-3xl gap-8 sm:grid-cols-2">
          {founders.map((founder, index) => (
            <li key={founder.name} className={cn('text-center', index === 1 && 'sm:mt-12')}>
              <div className="border border-amber-300/60 p-3">
                <AnimatedImage src={founder.image.src} alt={`Portrait of ${founder.name}`} className="aspect-4/5" />
              </div>
              <h3 className="mt-4 text-2xl">{founder.name}</h3>
              <p className="text-sm text-white/60">Rama Krishna Public School</p>
            </li>
          ))}
        </ul>
      </Section>
      <ImageTextSection
        eyebrow="The school today"
        title="A legacy that lives in classrooms"
        images={[photos.building, photos.graduation]}
      >
        <p>{mission[1]}</p>
      </ImageTextSection>
      <QuoteBand quote={vision} by="The school’s vision" image={photos.ground.src} />
      <Section>
        <PhotoStrip images={[photos.stage, photos.janmashtami, photos.choir, photos.ramgatha, photos.excursion]} />
      </Section>
    </InfoPage>
  )
}
