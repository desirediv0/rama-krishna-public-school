import { PhotoStrip } from '@/components/sections/blocks'
import { ComingSoon } from '@/components/sections/coming-soon'
import { FacilityCard } from '@/components/sections/facility-card'
import { CtaBand } from '@/components/ui/cta-band'
import { PageHero } from '@/components/ui/page-hero'
import { Container, Section, SectionHeading } from '@/components/ui/section'
import { facilities } from '@/lib/facilities'
import { pageMeta } from '@/lib/metadata'
import { photos } from '@/lib/photos'
import { facilitiesReady } from '@/lib/site'
import { cn } from '@/lib/utils'

const meta = pageMeta(
  'Campus Facilities',
  'Smart classrooms, laboratories, library, music room, medical room, transport and safety facilities.',
  '/facilities',
)
export const metadata = facilitiesReady ? meta : { ...meta, robots: { index: false } }

const pick = (slugs: string[]) => slugs.flatMap((slug) => facilities.find((item) => item.slug === slug) ?? [])

const groups = [
  {
    id: 'learning',
    label: 'Learning spaces',
    title: 'Where ideas begin',
    text: 'Classrooms and rooms that make everyday learning lively and hands-on.',
    items: pick(['smart-classrooms', 'library', 'activity-room']),
  },
  {
    id: 'labs',
    label: 'Laboratories',
    title: 'Learning by doing',
    text: 'Students question, test and observe, so that theory turns into understanding.',
    items: pick(['physics-lab', 'chemistry-lab', 'biology-lab', 'composite-lab', 'computer-lab', 'mathematics-lab']),
  },
  {
    id: 'arts',
    label: 'Arts & sport',
    title: 'Rhythm, stage and play',
    text: 'Music, dance and games help every child find something to love.',
    items: pick(['music-room', 'dance-room', 'sports']),
  },
  {
    id: 'care',
    label: 'Health, safety & comfort',
    title: 'Looked after, all day',
    text: 'From the bus ride in to the ride home, children are cared for.',
    items: pick(['medical-room', 'cctv', 'gps', 'ac-buses', 'ac-rooms', 'elevator']),
  },
]

const figures = [
  ['5,000+', 'Books in the library'],
  ['34,000+', 'Sq ft of playground'],
  ['24 hrs', 'Ambulance on call'],
  ['CCTV & GPS', 'Safety on campus and buses'],
]

export default function Page() {
  if (!facilitiesReady) return <ComingSoon />

  return (
    <>
      <PageHero
        title="Campus Facilities"
        text="Everything a child needs to learn, explore and stay safe."
        crumbs={[{ label: 'Facilities' }]}
        image={photos.physics.src}
        cta={{ href: '/school-tour', label: 'Take the school tour' }}
      />
      <div className="bg-peacock text-white">
        <Container>
          <ul className="grid grid-cols-2 gap-6 py-8 text-center lg:grid-cols-4">
            {figures.map(([value, label]) => (
              <li key={label}>
                <p className="font-serif text-2xl text-amber-300 sm:text-4xl">{value}</p>
                <p className="mt-1 text-sm text-white/85">{label}</p>
              </li>
            ))}
          </ul>
        </Container>
      </div>
      <nav aria-label="Facility groups" className="border-b border-line">
        <Container className="flex gap-1 overflow-x-auto">
          {groups.map((group) => (
            <a
              key={group.id}
              href={`#${group.id}`}
              className="shrink-0 border-b-3 border-transparent px-4 py-4 text-sm font-bold text-navy hover:border-peacock"
            >
              {group.label}
            </a>
          ))}
        </Container>
      </nav>

      {groups.map((group, index) => (
        <Section key={group.id} className={cn(index % 2 === 1 && 'bg-surface')}>
          <div id={group.id} className="scroll-mt-40">
            <SectionHeading eyebrow={group.label} title={group.title} />
          </div>
          <p className="-mt-2 mb-8 max-w-2xl leading-8 text-ink/80 sm:text-lg">{group.text}</p>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {group.items.map((item) => (
              <li key={item.slug} data-reveal>
                <FacilityCard item={item} />
              </li>
            ))}
          </ul>
        </Section>
      ))}

      <PhotoStrip images={[photos.courtyard, photos.ground, photos.exhibition, photos.choir, photos.plants]} />
      <CtaBand title="See the facilities in person" />
    </>
  )
}
