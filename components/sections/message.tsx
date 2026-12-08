import Image from 'next/image'
import { AnimatedImage, ImageGallery, QuoteBand, type Shot } from '@/components/sections/blocks'
import { InfoPage } from '@/components/sections/info-page'
import { Eyebrow, Prose, Section } from '@/components/ui/section'
import type { Person } from '@/lib/content'

type Props = { person: Person; title: string; path: string; images: Shot[]; pullQuote: string }

const portrait = (person: Person) => ({ src: person.image.src, alt: `${person.name}, ${person.role}` })

/** editorial: magazine spread (Director) · letter: portrait banner and a letter (Principal) */
export function MessageLayout({ variant, ...props }: Props & { variant: 'editorial' | 'letter' }) {
  const { person, title, path, images, pullQuote } = props
  const half = Math.ceil(person.message.length / 2)
  const signature = (
    <p className="mt-8 border-t border-line pt-4 font-serif text-2xl text-navy italic">
      {person.name}
      <span className="block font-sans text-sm text-muted not-italic">{person.role}, Rama Krishna Public School</span>
    </p>
  )

  if (variant === 'editorial')
    return (
      <InfoPage
        section="campus"
        path={path}
        title={title}
        text={person.quote}
        variant="overlap"
        image={person.image.src}
        inset={images[0].src}
      >
        <Section>
          <div className="grid gap-10 lg:grid-cols-[1fr_22rem]">
            <div data-reveal>
              <Eyebrow>From the {person.role}’s desk</Eyebrow>
              <Prose
                paragraphs={person.message.slice(0, half)}
                className="mt-5 first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-7xl first-letter:leading-none first-letter:text-navy"
              />
            </div>
            <aside className="self-start border-t-4 border-peacock bg-surface p-6">
              <p data-reveal className="font-serif text-2xl leading-snug text-navy">
                “{pullQuote}”
              </p>
            </aside>
          </div>
        </Section>
        <QuoteBand quote={person.quote} by={person.name} image={images[1].src} />
        <Section>
          <div className="grid items-start gap-10 lg:grid-cols-2">
            <AnimatedImage {...images[2]} className="aspect-4/3 lg:sticky lg:top-28" />
            <div data-reveal>
              <Prose paragraphs={person.message.slice(half)} />
              {signature}
            </div>
          </div>
        </Section>
      </InfoPage>
    )

  return (
    <InfoPage section="campus" path={path} title={title} text={`${person.name}, ${person.role}`} variant="band">
      <Section className="bg-surface">
        <div className="grid items-start gap-8 lg:grid-cols-[20rem_1fr]">
          <figure className="mx-auto w-full max-w-80 lg:sticky lg:top-28">
            <div className="relative aspect-4/5 overflow-hidden rounded-t-full border-4 border-white shadow-xl">
              <Image
                {...portrait(person)}
                alt={portrait(person).alt}
                fill
                loading="eager"
                sizes="20rem"
                className="object-cover object-top"
              />
            </div>
            <figcaption className="bg-navy p-4 text-center text-white">
              <p className="font-serif text-xl">{person.name}</p>
              <p className="text-xs text-white/70">{person.role}</p>
            </figcaption>
          </figure>
          <article data-reveal className="bg-white p-6 shadow-sm sm:p-12">
            <p className="font-serif text-2xl leading-snug text-peacock sm:text-3xl">“{person.quote}”</p>
            <Prose paragraphs={person.message} className="mt-6" />
            {signature}
          </article>
        </div>
      </Section>
      <QuoteBand quote={pullQuote} by="Our educational vision" image={images[0].src} />
      <Section>
        <ImageGallery images={images} />
      </Section>
    </InfoPage>
  )
}
