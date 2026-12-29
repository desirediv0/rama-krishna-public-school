import Image from 'next/image'
import { CtaBand } from '@/components/ui/cta-band'
import { PageHero } from '@/components/ui/page-hero'
import { Section, SectionHeading } from '@/components/ui/section'
import { campusImages, clubs, coCurricular, houses } from '@/lib/content'
import { pageMeta } from '@/lib/metadata'

export const metadata = pageMeta(
  'Co-Curricular Initiatives',
  'Clubs, sports and house activities beyond the classroom.',
  '/co-curricular',
)

const groups = [
  { title: 'Vocational Clubs', text: clubs.vocational, items: clubs.list, image: campusImages['music-room'] },
  { title: 'Sports Clubs', text: clubs.sportsText, items: clubs.sports, image: campusImages['art-craft'] },
]

export default function Page() {
  return (
    <>
      <PageHero
        title="Co-Curricular Initiatives"
        text="Learning opportunities beyond the curriculum and classrooms."
        crumbs={[{ label: 'Co-Curricular' }]}
      />
      <Section containerClassName="max-w-4xl text-center">
        <p className="text-lg leading-9 text-ink/80">{coCurricular}</p>
      </Section>
      {groups.map((group, index) => (
        <Section key={group.title} className={index === 0 ? 'bg-surface' : undefined}>
          <div className="grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 className="text-3xl text-navy">{group.title}</h2>
              <p className="mt-4 leading-8 text-ink/80 sm:text-lg">{group.text}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="border border-navy/25 bg-white px-4 py-2 text-sm font-bold text-navy">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative h-96 w-full">
              <Image
                src={group.image.src}
                alt={group.title}
                fill
                sizes="(min-width:1024px) 35vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </Section>
      ))}
      <Section className="bg-navy">
        <SectionHeading light center eyebrow="Houses" title={houses.names.join(' · ')} text={houses.text} />
      </Section>
      <CtaBand />
    </>
  )
}
