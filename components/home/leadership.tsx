import Image from 'next/image'
import { TextLink } from '@/components/ui/button'
import { Container, SectionHeading } from '@/components/ui/section'
import { chairperson, director, founders, principal } from '@/lib/content'
import { band } from './styles'

// In order of authority, the same as the menu: founders, chairperson, director, principal.
const messages = [
  { person: chairperson, text: chairperson.message[1], href: '/chairpersons-message' },
  { person: director, text: director.message[1], href: '/directors-message' },
  { person: principal, text: principal.message[1], href: '/principals-message' },
]

const label = 'text-[11px] font-extrabold tracking-[0.2em] uppercase'

/** The founders, then the three leadership messages side by side with photographs of the same size. */
export function LeadershipSection() {
  return (
    <section className={`${band} bg-linear-to-b from-white to-surface`}>
      <Container>
        <SectionHeading eyebrow="Leadership" title="Messages from our leadership" />

        <div
          data-reveal
          className="grid items-center gap-6 bg-navy p-6 text-white sm:p-8 lg:grid-cols-[1fr_34rem] lg:gap-12"
        >
          <div>
            <p className={`${label} text-amber-300`}>In remembrance</p>
            <h3 className="mt-2 text-3xl sm:text-4xl">Our founders</h3>
            <TextLink href="/our-founder" className="mt-5 border-white/40 text-white hover:border-white">
              About our founders
            </TextLink>
          </div>
          <ul className="grid grid-cols-2 gap-4 sm:gap-6">
            {founders.map((founder) => (
              <li key={founder.name}>
                <div className="relative aspect-5/4 border-4 border-white/90">
                  <Image
                    src={founder.image.src}
                    alt={`Portrait of ${founder.name}`}
                    fill
                    sizes="(min-width:1024px) 17rem, 50vw"
                    className="object-cover object-top"
                  />
                </div>
                <h4 className="mt-3 text-base sm:text-xl">{founder.name}</h4>
              </li>
            ))}
          </ul>
        </div>

        <ul className="mt-6 grid gap-6 lg:grid-cols-3">
          {messages.map(({ person, text, href }) => (
            <li key={person.role} data-reveal className="group flex flex-col bg-white shadow-xl shadow-navy/5">
              <div className="relative aspect-4/3 overflow-hidden lg:aspect-square">
                <Image
                  src={person.image.src}
                  alt={`${person.name}, ${person.role}`}
                  fill
                  sizes="(min-width:1024px) 33vw, 100vw"
                  className="object-cover object-[50%_30%] transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute bottom-0 left-0 bg-navy px-6 py-4 text-white">
                  <p className={`${label} text-amber-300`}>{person.role}</p>
                  <h3 className="mt-1 text-2xl">{person.name}</h3>
                </div>
              </div>
              <div className="flex flex-1 flex-col items-start p-6 sm:p-8">
                <p className="font-serif text-xl leading-snug text-navy sm:text-2xl lg:text-xl xl:text-2xl">
                  “{person.quote}”
                </p>
                <p className="mt-4 mb-5 line-clamp-4 leading-7 text-ink/75 sm:text-lg">{text}</p>
                <TextLink href={href} className="mt-auto">
                  Read the full message
                </TextLink>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
