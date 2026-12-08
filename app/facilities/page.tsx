import { AnimatedImage, PhotoStrip } from '@/components/sections/blocks'
import { ComingSoon } from '@/components/sections/coming-soon'
import { CtaBand } from '@/components/ui/cta-band'
import { PageHero } from '@/components/ui/page-hero'
import { Container, Section, SectionHeading } from '@/components/ui/section'
import { facilities, type Facility } from '@/lib/facilities'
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

const learning = pick(['smart-classrooms', 'library', 'activity-room'])
const labs = pick(['physics-lab', 'chemistry-lab', 'biology-lab', 'composite-lab', 'computer-lab', 'mathematics-lab'])
const arts = pick(['music-room', 'dance-room', 'sports'])
const care = pick(['medical-room', 'cctv', 'gps', 'ac-buses', 'ac-rooms', 'elevator'])

// Facilities without their own photograph borrow a relevant real one, or show the icon alone.
const extra: Record<string, string> = { sports: photos.badminton.src, 'dance-room': photos.ramgatha.src }

function Tile({ item, className }: { item: Facility; className?: string }) {
  const { slug, name, icon: Icon, text } = item
  const image = item.image?.src ?? extra[slug]
  return (
    <article id={slug} data-reveal className={cn('flex scroll-mt-28 flex-col border border-line bg-white', className)}>
      {image && <AnimatedImage src={image} alt={name} className="min-h-56 flex-1" />}
      <div className="flex gap-4 p-5">
        <Icon aria-hidden className="size-11 shrink-0 bg-navy p-2.5 text-white" />
        <div>
          <h3 className="text-xl text-navy">{name}</h3>
          <p className="mt-1 text-sm leading-7 text-muted">{text}</p>
        </div>
      </div>
    </article>
  )
}

const jump = [
  { href: '#learning', label: 'Learning spaces' },
  { href: '#labs', label: 'Laboratories' },
  { href: '#arts', label: 'Arts & sport' },
  { href: '#care', label: 'Health, safety & comfort' },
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
      <nav aria-label="Facility groups" className="border-b border-line">
        <Container className="flex gap-1 overflow-x-auto">
          {jump.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 border-b-3 border-transparent px-4 py-4 text-sm font-bold text-navy hover:border-peacock"
            >
              {item.label}
            </a>
          ))}
        </Container>
      </nav>

      <Section>
        <div id="learning" className="scroll-mt-28">
          <SectionHeading eyebrow="Learning spaces" title="Where ideas begin" />
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          <Tile item={learning[0]} className="lg:col-span-2 lg:row-span-2" />
          <Tile item={learning[1]} />
          <Tile item={learning[2]} />
        </div>
      </Section>

      <Section className="bg-surface">
        <div id="labs" className="scroll-mt-28">
          <SectionHeading eyebrow="Laboratories" title="Learning by doing" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {labs.map((item) => (
            <Tile
              key={item.slug}
              item={item}
              className={cn(!item.image && 'justify-end border-t-4 border-t-peacock')}
            />
          ))}
        </div>
      </Section>

      <Section>
        <div id="arts" className="scroll-mt-28">
          <SectionHeading eyebrow="Arts & sport" title="Rhythm, stage and play" />
        </div>
        <div className="grid gap-4 lg:grid-cols-[1fr_1fr_1.4fr]">
          {arts.map((item) => (
            <Tile key={item.slug} item={item} className="lg:h-[32rem]" />
          ))}
        </div>
      </Section>

      <section id="care" className="scroll-mt-20 bg-navy py-10 text-white sm:py-14 lg:py-18">
        <Container>
          <SectionHeading light eyebrow="Health, safety & comfort" title="Looked after, all day" />
          <ul className="grid gap-px bg-white/15 md:grid-cols-2 lg:grid-cols-3">
            {care.map(({ slug, name, icon: Icon, text, image }) => (
              <li key={slug} id={slug} data-reveal className="scroll-mt-28 bg-navy">
                {image && <AnimatedImage src={image.src} alt={name} className="h-48" />}
                <div className="p-5">
                  <Icon aria-hidden className="size-8 text-amber-300" />
                  <h3 className="mt-3 text-xl">{name}</h3>
                  <p className="mt-2 text-sm leading-7 text-white/75">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Section>
        <SectionHeading eyebrow="In use" title="Facilities in daily school life" />
        <PhotoStrip images={[photos.courtyard, photos.ground, photos.exhibition, photos.choir, photos.plants]} />
      </Section>
      <CtaBand title="See the facilities in person" />
    </>
  )
}
