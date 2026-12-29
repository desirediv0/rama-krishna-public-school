import Image from 'next/image'
import Link from 'next/link'
import { AirVent, Atom, BriefcaseMedical, Bus, Cctv, Laptop, Library } from '@/components/ui/color-icons'
import { MonitorPlay, Music, Shapes, Sigma, Trophy } from '@/components/ui/color-icons'
import { ButtonLink, TextLink } from '@/components/ui/button'
import { Container, Eyebrow, SectionHeading } from '@/components/ui/section'
import { campusImages, specialEducator, staffStrength } from '@/lib/content'
import { cn } from '@/lib/utils'
import { band, heading } from './styles'

const wide = 'col-span-2'
const big = 'col-span-2 row-span-2'

// Order and spans fill a 4-column grid without holes.
const bento = [
  {
    id: 'smart-classrooms',
    title: 'Smart Classrooms',
    text: 'Interactive, technology-supported lessons.',
    icon: MonitorPlay,
    image: campusImages['smart-class'].src,
    span: big,
  },
  {
    id: 'library',
    title: 'Library',
    text: 'Over 5,000 books and growing.',
    icon: Library,
    image: campusImages.library.src,
    span: 'row-span-2',
  },
  { id: 'computer-lab', title: 'Computer Lab', text: '600 sq ft, with internet.', icon: Laptop },
  { id: 'mathematics-lab', title: 'Mathematics Lab', text: 'A dedicated 500 sq ft lab.', icon: Sigma },
  {
    id: 'physics-lab',
    title: 'Science Labs',
    text: 'Physics, Chemistry and Biology practicals.',
    icon: Atom,
    image: campusImages['biology-lab'].src,
    span: wide,
  },
  {
    id: 'music-room',
    title: 'Dance & Music',
    text: 'Tapping Toes and Sweet Melodies clubs.',
    icon: Music,
    image: campusImages['music-room'].src,
  },
  {
    id: 'activity-room',
    title: 'Activity Room',
    text: 'Art, craft and self-expression.',
    icon: Shapes,
    image: campusImages['art-craft'].src,
  },
  {
    id: 'sports',
    title: 'Sports & Games',
    text: 'Indoor games and a large playground.',
    icon: Trophy,
    image: '/images/gallery/term-1-ptm/1.webp',
    span: wide,
  },
  {
    id: 'medical-room',
    title: 'Medical Room',
    text: 'Ambulance on call 24 hours.',
    icon: BriefcaseMedical,
    image: campusImages.infirmary.src,
  },
  {
    id: 'ac-buses',
    title: 'AC Buses',
    text: 'School buses, each with a nanny.',
    icon: Bus,
    image: campusImages.transport.src,
  },
  {
    id: 'cctv',
    title: 'CCTV & GPS',
    text: 'Campus surveillance and GPS-enabled buses.',
    icon: Cctv,
    image: campusImages.security.src,
    span: wide,
  },
  {
    id: 'ac-rooms',
    title: 'AC Rooms & Elevator',
    text: 'Ask the school office for details.',
    icon: AirVent,
    span: wide,
  },
]

export function FacilitiesBento() {
  return (
    <section className={`${band} bg-surface`}>
      <Container>
        <SectionHeading
          className="mb-6 md:mb-8"
          eyebrow="Facilities"
          title="Spaces made for learning"
          action={<ButtonLink href="/facilities">All facilities</ButtonLink>}
        />
        <ul className="grid grid-flow-dense auto-rows-[9.5rem] grid-cols-2 gap-2 sm:auto-rows-[12.5rem] sm:grid-cols-4 sm:gap-3">
          {bento.map(({ id, title, text, icon: Icon, image, span }) => (
            <li key={id} data-reveal className={span}>
              <Link
                href={`/facilities/${id}`}
                className={cn(
                  'group relative flex h-full flex-col justify-end overflow-hidden p-4 text-white',
                  image ? 'bg-navy-dark' : 'bg-navy transition-colors hover:bg-peacock',
                )}
              >
                {image && (
                  <>
                    <Image
                      src={image}
                      alt=""
                      fill
                      sizes="(min-width:640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <span aria-hidden className="absolute inset-0 bg-linear-to-t from-navy-dark via-navy-dark/35" />
                  </>
                )}
                <Icon aria-hidden className="relative mb-auto size-9 bg-white p-2 text-navy" />
                <h3 className="relative text-lg leading-tight">{title}</h3>
                <p className="relative mt-1 text-xs text-white/80">{text}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

const tour = [
  { src: '/images/gallery/150-years-completion-of-vande-matram/3.webp', alt: 'Assembly on the school ground' },
  { src: '/images/gallery/children-s-day/15.webp', alt: 'Students seated in the central courtyard' },
  { src: campusImages.transport.src, alt: 'School bus at the main gate' },
]

export function ExploreCampus() {
  return (
    <section className={`${band} overflow-hidden`}>
      <Container className="relative">
        <p
          aria-hidden
          className="absolute -top-6 right-8 hidden font-serif text-[9rem] leading-none text-surface lg:block"
        >
          Campus
        </p>
        <div className="relative grid gap-4 lg:grid-cols-12">
          <div data-clip className="relative aspect-4/3 lg:col-span-7 lg:row-span-2 lg:aspect-auto lg:min-h-[30rem]">
            <Image
              src={tour[0].src}
              alt={tour[0].alt}
              fill
              sizes="(min-width:1024px) 60vw, 100vw"
              className="object-cover"
            />
          </div>
          <div data-reveal className="self-end lg:col-span-5 lg:pl-8">
            <Eyebrow>Explore our campus</Eyebrow>
            <h2 className={heading}>Open grounds, bright corridors, room to grow</h2>
            <p className="mt-4 leading-8 text-ink/80 sm:text-lg">
              Walk through our classrooms, courtyard and playground in the school video, or visit us during office
              hours.
            </p>
            <div className="mt-5 flex flex-wrap gap-5">
              <ButtonLink href="/school-tour">Take the school tour</ButtonLink>
              <TextLink href="/contact" className="self-center">
                Plan a visit
              </TextLink>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 lg:col-span-5 lg:-ml-16">
            {tour.slice(1).map((photo, index) => (
              <div
                key={photo.src}
                data-clip
                className={cn('relative aspect-4/5 border-4 border-white shadow-xl', index === 1 && 'lg:mt-8')}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width:1024px) 20vw, 50vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}

const educators = [
  { src: '/images/achievements/3.webp', span: 'col-span-2' },
  { src: '/images/achievements/1.webp', span: '' },
  { src: '/images/achievements/7.webp', span: '' },
]

export function Faculty() {
  return (
    <section className={`${band} border-y border-line bg-surface`}>
      <Container className="grid items-center gap-8 lg:grid-cols-[1fr_1.3fr] lg:gap-14">
        <div data-reveal>
          <Eyebrow>Our faculty</Eyebrow>
          <h2 className={heading}>Mentors who bring out each child’s strengths</h2>
          <dl className="mt-6 grid grid-cols-4 divide-x divide-line border border-line bg-white text-center">
            {staffStrength.map((item) => (
              <div key={item.label} className="flex flex-col-reverse py-4">
                <dt className="text-[11px] font-bold text-muted">{item.label}</dt>
                <dd className="font-serif text-3xl text-navy">{item.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm leading-7 text-muted">
            Supported by a special educator, {specialEducator.name} ({specialEducator.qualification}).
          </p>
          <ButtonLink href="/our-faculty" className="mt-5">
            Meet our faculty
          </ButtonLink>
        </div>
        <figure>
          <div className="grid grid-cols-2 gap-3">
            {educators.map(({ src, span }) => (
              <div
                key={src}
                data-clip
                className={cn('group relative overflow-hidden', span ? 'aspect-2/1' : 'aspect-4/3', span)}
              >
                <Image
                  src={src}
                  alt="Educators from our school receiving recognition"
                  fill
                  sizes="(min-width:1024px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            ))}
          </div>
          <figcaption className="mt-3 text-xs text-muted">Our educators at award ceremonies.</figcaption>
        </figure>
      </Container>
    </section>
  )
}
