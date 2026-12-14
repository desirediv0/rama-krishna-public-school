import Image from 'next/image'
import Link from 'next/link'
import {
  AirVent,
  BookOpen,
  Cctv,
  Flag,
  GpsFix,
  HeartHandshake,
  Library,
  Megaphone,
  MonitorPlay,
  School,
  ShieldStar,
  SoccerBall,
  TestTubes,
  Trophy,
  Users,
  UsersThree,
} from '@/components/ui/color-icons'
import { ButtonLink, TextLink } from '@/components/ui/button'
import { Container, Eyebrow } from '@/components/ui/section'
import { aboutCampus, campusImages, clubs, curriculum, houses, principal, specialEducator, vision } from '@/lib/content'
import { news } from '@/lib/news'
import { repeatTo } from '@/lib/utils'
import { band, heading } from './styles'

export function HeadlineTicker() {
  const latest = news.slice(0, 6)
  const run = repeatTo(latest, 12)
  return (
    <div className="flex items-stretch border-b border-line bg-surface text-sm">
      <p className="z-10 flex shrink-0 items-center gap-2 bg-peacock px-4 py-3 font-bold text-white sm:px-6">
        <Megaphone aria-hidden className="size-4" /> Latest
      </p>
      <div className="min-w-0 flex-1 overflow-hidden motion-reduce:overflow-x-auto">
        <div
          // Keeps the scroll speed the same however many headlines there are.
          style={{ animationDuration: `${run.length * 6}s` }}
          className="flex w-max animate-marquee-x hover:[animation-play-state:paused] motion-reduce:animate-none"
        >
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} inert={copy === 1} className="flex">
              {run.map((item, index) => (
                <li
                  key={index}
                  aria-hidden={index >= latest.length || undefined}
                  inert={index >= latest.length || undefined}
                >
                  <Link
                    href={item.href}
                    className="block px-6 py-3 font-semibold whitespace-nowrap text-navy hover:underline"
                  >
                    ◆ {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  )
}

const highlights = [
  { value: '5,000+', label: 'Library books', icon: Library },
  { value: '22', label: 'Classrooms', icon: School },
  { value: '6', label: 'Labs', icon: TestTubes },
  { value: '34,000+', label: 'Sq ft playground', icon: SoccerBall },
  { value: '1:20', label: 'Teacher–section ratio', icon: Users },
  { value: '4', label: 'School houses', icon: ShieldStar },
  { value: '7', label: 'Student clubs', icon: UsersThree },
  { value: 'AC', label: 'Campus', icon: AirVent },
  { value: 'CCTV', label: 'Campus & buses', icon: Cctv },
  { value: 'GPS', label: 'Enabled buses', icon: GpsFix },
]

export function Highlights() {
  return (
    <section aria-label="School highlights" className="bg-navy text-white">
      <Container>
        <dl className="grid grid-cols-2 gap-px bg-white/10 sm:grid-cols-5 lg:grid-cols-10">
          {highlights.map(({ value, label, icon: Icon }) => (
            <div key={label} data-reveal className="flex flex-col items-center bg-navy px-3 py-6 text-center lg:px-1.5">
              <Icon aria-hidden className="mb-2 size-6 text-amber-300" />
              <dt className="order-2 text-[11px] font-bold tracking-wider text-white/70 uppercase lg:text-[10px] lg:tracking-wide">
                {label}
              </dt>
              <dd className="order-1 font-serif text-3xl lg:text-xl xl:text-2xl">{value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  )
}

export function Welcome() {
  return (
    <section className={band}>
      <Container className="grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <div data-reveal>
          <Eyebrow>Welcome to our school</Eyebrow>
          <h2 className={heading}>A warm welcome to Rama Krishna Public School</h2>
          <p className="mt-5 leading-8 text-ink/80">{principal.message[0]}</p>
          <p className="mt-3 leading-8 text-ink/80 max-sm:hidden">{principal.message[2]}</p>
          <p className="mt-5 border-l-4 border-peacock pl-4 font-serif text-lg text-navy italic">“{principal.quote}”</p>
          <p className="mt-2 pl-5 text-sm text-muted">
            {principal.name}, {principal.role}
          </p>
          <ButtonLink href="/principals-message" className="mt-6">
            Read More
          </ButtonLink>
        </div>
        <div className="relative pb-14 sm:pb-20">
          <div data-clip className="relative ml-auto aspect-4/5 w-4/5">
            <Image
              src="/images/slider/slide-2.webp"
              alt="Students and staff on stage at a school ceremony"
              fill
              sizes="(min-width:1024px) 40vw, 80vw"
              className="object-cover object-bottom"
            />
          </div>
          <div data-clip className="absolute bottom-0 left-0 aspect-4/3 w-3/5 border-8 border-white shadow-xl">
            <Image
              src={campusImages['art-craft'].src}
              alt="Children folding paper in an art class"
              fill
              sizes="(min-width:1024px) 30vw, 60vw"
              className="object-cover"
            />
          </div>
          <div
            aria-hidden
            className="absolute top-6 left-4 hidden size-24 border-t-4 border-l-4 border-amber-300 sm:block"
          />
        </div>
      </Container>
    </section>
  )
}

export function AboutCampus() {
  return (
    <section className="grid bg-surface lg:grid-cols-2">
      <div className="relative min-h-72 overflow-hidden sm:min-h-96">
        <div data-parallax="6" className="absolute inset-x-0 -inset-y-10">
          <Image
            src={campusImages.campus.src}
            alt="The Rama Krishna Public School building"
            fill
            sizes="(min-width:1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
      <div className="px-5 py-10 sm:px-10 lg:py-16 xl:pr-24">
        <div data-reveal>
          <Eyebrow>About our campus</Eyebrow>
          <h2 className={heading}>An open campus near the Aravalli Hills</h2>
          <p className="mt-5 leading-8 text-ink/80">{aboutCampus[0]}</p>
          <p className="mt-3 leading-8 text-ink/80">{aboutCampus[1]}</p>
        </div>
        <blockquote data-reveal className="mt-6 bg-white p-5 shadow-sm">
          <p className="text-[11px] font-extrabold tracking-widest text-peacock uppercase">Our vision</p>
          <p className="mt-2 font-serif leading-relaxed text-navy">{vision}</p>
        </blockquote>
        <ButtonLink href="/about-campus" className="mt-6">
          Explore Campus
        </ButtonLink>
      </div>
    </section>
  )
}

const reasons = [
  { icon: BookOpen, title: 'CBSE pattern', text: curriculum.points[0] },
  { icon: MonitorPlay, title: 'Technology in class', text: curriculum.points[2] },
  {
    icon: Flag,
    title: 'House system',
    text: `${houses.names.join(', ')} houses build teamwork and healthy competition.`,
  },
  { icon: HeartHandshake, title: 'Inclusive support', text: `A special educator, ${specialEducator.qualification}.` },
  { icon: Trophy, title: 'Sports', text: `${clubs.sports.slice(0, 5).join(', ')} and more.` },
  { icon: Users, title: 'Clubs every week', text: clubs.list.slice(0, 4).join(', ') + ' and more.' },
]

export function WhyChoose() {
  return (
    <section className={`${band} relative overflow-hidden bg-navy text-white`}>
      <div aria-hidden className="absolute -top-40 -right-32 size-96 rounded-full border-48 border-white/5" />
      <Container className="grid gap-8 lg:grid-cols-[20rem_1fr] lg:gap-12">
        <div className="flex flex-col">
          <div data-reveal>
            <Eyebrow light>Why choose us</Eyebrow>
            <h2 className="mt-3 text-3xl leading-tight sm:text-4xl">Learning that builds mind and character</h2>
          </div>
          <div data-clip className="relative mt-6 min-h-48 flex-1">
            <Image
              src={campusImages['physics-lab'].src}
              alt="Students doing a practical in the physics lab"
              fill
              sizes="(min-width:1024px) 20rem, 100vw"
              className="object-cover"
            />
          </div>
        </div>
        <ul className="grid grid-cols-2 content-center gap-x-4 sm:gap-x-10">
          {reasons.map(({ icon: Icon, title, text }, index) => (
            <li key={title} data-reveal className="border-t border-white/20 py-4 sm:py-6">
              <div className="flex items-start justify-between">
                <Icon aria-hidden className="size-8 text-amber-300" />
                <span aria-hidden className="font-serif text-3xl text-white/20">
                  0{index + 1}
                </span>
              </div>
              <h3 className="mt-3 text-lg sm:text-xl">{title}</h3>
              <p className="mt-2 text-xs leading-5 text-white/70 sm:text-sm sm:leading-7">{text}</p>
            </li>
          ))}
        </ul>
      </Container>
      <Container className="mt-4">
        <TextLink href="/curriculum" className="border-white/40 text-white hover:border-white">
          Curriculum details
        </TextLink>
      </Container>
    </section>
  )
}
