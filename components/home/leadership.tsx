import Image from 'next/image'
import { TextLink } from '@/components/ui/button'
import { Container, SectionHeading } from '@/components/ui/section'
import { chairperson, director, founders, principal } from '@/lib/content'
import { band } from './styles'

const messages = [
  { person: director, text: director.message[1], href: '/directors-message' },
  { person: principal, text: principal.message[1], href: '/principals-message' },
]

const label = 'text-[11px] font-extrabold tracking-[0.2em] uppercase'

/** All four leadership messages visible together, with large photographs. */
export function LeadershipSection() {
  return (
    <section className={`${band} bg-linear-to-b from-white to-surface`}>
      <Container>
        <SectionHeading eyebrow="Leadership" title="Messages from our leadership" />

        <ul className="grid gap-6 lg:grid-cols-2">
          {messages.map(({ person, text, href }) => (
            <li key={person.role} data-reveal className="group flex flex-col bg-white shadow-xl shadow-navy/5">
              <div className="relative aspect-4/3 overflow-hidden">
                <Image
                  src={person.image.src}
                  alt={`${person.name}, ${person.role}`}
                  fill
                  sizes="(min-width:1024px) 50vw, 100vw"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute bottom-0 left-0 bg-navy px-6 py-4 text-white">
                  <p className={`${label} text-amber-300`}>{person.role}</p>
                  <h3 className="mt-1 text-2xl">{person.name}</h3>
                </div>
              </div>
              <div className="flex flex-1 flex-col items-start p-6 sm:p-8">
                <p className="font-serif text-xl leading-snug text-navy sm:text-2xl">“{person.quote}”</p>
                <p className="mt-4 mb-5 line-clamp-4 leading-7 text-ink/75">{text}</p>
                <TextLink href={href} className="mt-auto">
                  Read the full message
                </TextLink>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-6 grid gap-6 lg:grid-cols-[2fr_1fr]">
          <div data-reveal className="bg-navy p-6 text-white sm:p-8">
            <p className={`${label} text-amber-300`}>Our founders</p>
            <ul className="mt-5 grid grid-cols-2 gap-4 sm:gap-6">
              {founders.map((founder) => (
                <li key={founder.name}>
                  <div className="relative aspect-5/4 border-4 border-white/90">
                    <Image
                      src={founder.image.src}
                      alt={`Portrait of ${founder.name}`}
                      fill
                      sizes="(min-width:1024px) 33vw, 50vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <h3 className="mt-3 text-base sm:text-xl">{founder.name}</h3>
                </li>
              ))}
            </ul>
            <TextLink href="/our-founder" className="mt-5 border-white/40 text-white hover:border-white">
              About our founders
            </TextLink>
          </div>

          <div
            data-reveal
            className="flex flex-col items-center justify-center bg-white p-8 text-center shadow-xl shadow-navy/5"
          >
            <div className="relative aspect-4/5 w-36 overflow-hidden rounded-t-full border-4 border-white shadow-lg">
              <Image
                src={chairperson.image.src}
                alt={`${chairperson.name}, ${chairperson.role}`}
                fill
                sizes="9rem"
                className="object-cover object-top"
              />
            </div>
            <p className={`${label} mt-5 text-peacock`}>{chairperson.role}</p>
            <h3 className="mt-2 text-2xl text-navy">{chairperson.name}</h3>
            <p className="mt-3 mb-5 font-serif text-lg leading-snug text-navy/80">“{chairperson.quote}”</p>
            <TextLink href="/chairpersons-message">Read the full message</TextLink>
          </div>
        </div>
      </Container>
    </section>
  )
}
