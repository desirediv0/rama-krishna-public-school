import { AnimatedImage, ImageTextSection, PhotoStrip, type Shot } from '@/components/sections/blocks'
import { InfoPage } from '@/components/sections/info-page'
import { ButtonLink } from '@/components/ui/button'
import { Section, SectionHeading } from '@/components/ui/section'
import { aboutCampus } from '@/lib/content'
import { pageMeta } from '@/lib/metadata'
import { photos } from '@/lib/photos'
import { site } from '@/lib/site'
import { cn } from '@/lib/utils'

export const metadata = pageMeta(
  'School Tour',
  'Take a video and photo tour of the Rama Krishna Public School campus in Sector 69, Gurugram.',
  '/school-tour',
)

const stops: { title: string; text: string; images: Shot[] }[] = [
  { title: 'Classrooms', text: 'Smart, interactive lessons.', images: [photos.smartClass] },
  {
    title: 'Laboratories',
    text: 'Physics, Biology and Chemistry.',
    images: [photos.physics, photos.biology, photos.chemistry],
  },
  { title: 'Library', text: 'Over 5,000 books.', images: [photos.library] },
  { title: 'Sports', text: 'Playground and indoor games.', images: [photos.badminton, photos.ground] },
  { title: 'Activity spaces', text: 'Art, craft and music.', images: [photos.art, photos.music] },
]

export default function Page() {
  return (
    <InfoPage
      section="campus"
      path="/school-tour"
      title="School Tour"
      text="Walk through our campus, then visit us in person."
      image={photos.bus.src}
    >
      <Section className="bg-navy-dark">
        <div className="mx-auto aspect-video max-w-5xl border-4 border-white/10">
          <iframe
            src="https://www.youtube-nocookie.com/embed/xAG86dgbxN4"
            title="Rama Krishna Public School video"
            loading="lazy"
            allow="accelerometer; encrypted-media; picture-in-picture"
            allowFullScreen
            className="size-full"
          />
        </div>
      </Section>
      <ImageTextSection
        eyebrow="Campus overview"
        title="Open and welcoming"
        images={[photos.building, photos.courtyard]}
      >
        <p>{aboutCampus[1]}</p>
      </ImageTextSection>
      <Section className="bg-surface">
        <SectionHeading eyebrow="Photo tour" title="Stop by stop" />
        <ol className="space-y-8">
          {stops.map((stop, index) => (
            <li key={stop.title} className="grid gap-4 border-t border-navy/15 pt-5 lg:grid-cols-[14rem_1fr]">
              <div data-reveal>
                <p className="font-serif text-5xl text-navy/25">0{index + 1}</p>
                <h3 className="text-2xl text-navy">{stop.title}</h3>
                <p className="text-sm text-muted">{stop.text}</p>
              </div>
              <div
                className={cn(
                  'grid gap-3',
                  stop.images.length === 2 && 'sm:grid-cols-[2fr_1fr]',
                  stop.images.length === 3 && 'sm:grid-cols-3',
                )}
              >
                {stop.images.map((image) => (
                  <AnimatedImage key={image.src} {...image} className="h-60 sm:h-72" />
                ))}
              </div>
            </li>
          ))}
        </ol>
      </Section>
      <Section>
        <PhotoStrip
          images={[photos.janmashtami, photos.graduation, photos.rampwalk, photos.ramgatha, photos.excursion]}
        />
        <div className="mt-6 text-center">
          <p className="mb-4 text-sm text-muted">Visiting hours: {site.officeHours}</p>
          <ButtonLink href="/contact">Plan your visit</ButtonLink>
        </div>
      </Section>
    </InfoPage>
  )
}
