import Image from 'next/image'
import Link from 'next/link'
import { ImageGallery, ImageTextSection } from '@/components/sections/blocks'
import { InfoPage } from '@/components/sections/info-page'
import { Section, SectionHeading } from '@/components/ui/section'
import { director, principal, specialEducator, staffStrength } from '@/lib/content'
import { pageMeta } from '@/lib/metadata'
import { photos } from '@/lib/photos'

export const metadata = pageMeta(
  'Our Faculty',
  'Leadership and teaching staff strength at Rama Krishna Public School.',
  '/our-faculty',
)

const leaders = [
  { person: director, href: '/directors-message' },
  { person: principal, href: '/principals-message' },
]

const awards = [3, 1, 2, 4, 7].map((n) => ({
  src: `/images/achievements/${n}.webp`,
  alt: 'Our educators receiving recognition',
}))

export default function Page() {
  return (
    <InfoPage
      section="campus"
      path="/our-faculty"
      title="Our Faculty"
      text="Dedicated educators who serve as mentors and facilitators."
      image={awards[0].src}
      inset={photos.smartClass.src}
      variant="overlap"
    >
      <ImageTextSection eyebrow="Our educators" title="Mentors, not only teachers" images={[photos.ptm]}>
        <p>{principal.message[3]}</p>
      </ImageTextSection>
      <Section className="bg-surface">
        <SectionHeading eyebrow="School leadership" title="Who guides the school" />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {leaders.map(({ person, href }) => (
            <li key={person.name} data-reveal>
              <Link href={href} className="group relative block aspect-4/5 overflow-hidden text-white">
                <Image
                  src={person.image.src}
                  alt={person.name}
                  fill
                  sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-navy-dark to-transparent p-5 pt-16">
                  <span className="block font-serif text-2xl">{person.name}</span>
                  <span className="text-xs text-amber-300">{person.role}</span>
                </span>
              </Link>
            </li>
          ))}
          <li data-reveal className="flex flex-col justify-end bg-navy p-6 text-white">
            <p className="text-[11px] font-extrabold tracking-widest text-amber-300 uppercase">
              Special Educator and Wellness Teacher
            </p>
            <h3 className="mt-2 text-3xl">{specialEducator.name}</h3>
            <p className="mt-1 text-sm text-white/70">{specialEducator.qualification}</p>
          </li>
        </ul>
        <dl className="mt-5 grid grid-cols-4 divide-x divide-line bg-white text-center">
          {staffStrength.map((item) => (
            <div key={item.label} className="flex flex-col-reverse py-5">
              <dt className="text-xs font-bold text-muted">{item.label}</dt>
              <dd className="font-serif text-4xl text-navy">{item.value}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <Section>
        <SectionHeading eyebrow="Recognition" title="Our educators at award ceremonies" />
        <ImageGallery images={awards} />
      </Section>
    </InfoPage>
  )
}
