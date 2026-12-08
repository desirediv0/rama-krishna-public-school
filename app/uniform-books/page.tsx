import { ImageTextSection } from '@/components/sections/blocks'
import { InfoPage } from '@/components/sections/info-page'
import { Notice, Section, SectionHeading } from '@/components/ui/section'
import { curriculum, houses } from '@/lib/content'
import { pageMeta } from '@/lib/metadata'
import { photos } from '@/lib/photos'
import { site } from '@/lib/site'
import { cn } from '@/lib/utils'

export const metadata = pageMeta('Uniform and Books', 'Uniform and book information for students.', '/uniform-books')

// Order follows houses.names: Ganga, Yamuna, Saraswati, Godavari.
const colours = ['bg-red-600', 'bg-emerald-800', 'bg-yellow-400 text-navy', 'bg-orange-600']

export default function Page() {
  return (
    <InfoPage
      section="parents"
      path="/uniform-books"
      title="Uniform and Books"
      text="What your child wears and studies."
      image={photos.art.src}
      variant="split"
    >
      <ImageTextSection eyebrow="Uniform" title="School and house uniform" images={[photos.courtyard, photos.plants]}>
        <p>
          Students belong to one of four houses and wear the house uniform on days announced by the school, such as
          parent–teacher meetings.
        </p>
      </ImageTextSection>
      <ul className="grid grid-cols-2 lg:grid-cols-4">
        {houses.names.map((name, index) => (
          <li key={name} className={cn('p-8 text-center font-serif text-2xl text-white', colours[index])}>
            {name} House
          </li>
        ))}
      </ul>
      <Section className="bg-surface">
        <SectionHeading eyebrow="Books" title="Subjects taught" />
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {curriculum.subjects.map((subject) => (
            <li key={subject} data-reveal className="border-l-4 border-peacock bg-white p-4 font-bold text-navy">
              {subject}
            </li>
          ))}
        </ul>
        <Notice title="Book list and uniform details" className="mt-6 bg-white">
          <p>
            The class-wise book list and uniform specifications are available from the school office on {site.phones[0]}
            .
          </p>
        </Notice>
      </Section>
    </InfoPage>
  )
}
