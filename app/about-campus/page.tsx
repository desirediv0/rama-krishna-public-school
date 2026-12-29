import { BookOpen, Library, MonitorPlay, School } from '@/components/ui/color-icons'
import { FeatureList, ImageGallery, ImageTextSection, QuoteBand } from '@/components/sections/blocks'
import { InfoPage } from '@/components/sections/info-page'
import { ButtonLink } from '@/components/ui/button'
import { Section, SectionHeading } from '@/components/ui/section'
import { aboutCampus, curriculum, mission, vision } from '@/lib/content'
import { pageMeta } from '@/lib/metadata'
import { photos } from '@/lib/photos'

export const metadata = pageMeta(
  'About Campus',
  'An open, co-educational English-medium campus in Sector 69, Gurugram, close to the Aravalli Hills.',
  '/about-campus',
)

const highlights = [
  { icon: School, title: '22 classrooms', text: 'Open, bright spaces around a central courtyard.' },
  { icon: Library, title: '5,000+ books', text: 'A library of fact, fiction and reference that keeps growing.' },
  { icon: MonitorPlay, title: 'Smart classes', text: 'Technology that makes lessons interactive.' },
  { icon: BookOpen, title: 'CBSE curriculum', text: 'English medium, co-educational.' },
]

export default function Page() {
  return (
    <InfoPage
      section="campus"
      path="/about-campus"
      title="About Campus"
      text="A beautiful and open campus with a vibrant learning environment."
      image={photos.building.src}
      cta={{ href: '/school-tour', label: 'Take the school tour' }}
    >
      <ImageTextSection
        eyebrow="Introduction"
        title="Close to the Aravalli Hills"
        images={[photos.courtyard, photos.plants]}
      >
        {aboutCampus.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </ImageTextSection>
      <QuoteBand quote={vision} by="Our vision" image={photos.ground.src} />
      <ImageTextSection
        eyebrow="Our mission"
        title="Prepared for a changing world"
        images={[photos.exhibition]}
        reverse
      >
        {mission.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </ImageTextSection>
      <Section className="bg-surface">
        <SectionHeading eyebrow="Campus highlights" title="Infrastructure and environment" />
        <FeatureList items={highlights} />
      </Section>
      <ImageTextSection
        eyebrow="Academic environment"
        title="Growing with every stage"
        images={[photos.smartClass, photos.library]}
      >
        <p>{curriculum.intro}</p>
      </ImageTextSection>
      <Section className="pt-0 sm:pt-0 lg:pt-0">
        <ImageGallery images={[photos.building, photos.biology, photos.music, photos.badminton, photos.bus]} />
        <ButtonLink href="/facilities" className="mt-8">
          Explore Facilities
        </ButtonLink>
      </Section>
    </InfoPage>
  )
}
