import { ImageTextSection } from '@/components/sections/blocks'
import { InfoPage } from '@/components/sections/info-page'
import { Notice, Section, SectionHeading } from '@/components/ui/section'
import { pageMeta } from '@/lib/metadata'
import { photos } from '@/lib/photos'
import { site } from '@/lib/site'
import { cn } from '@/lib/utils'

export const metadata = pageMeta('School Timings', 'School office and visiting timings.', '/school-timings')

const week = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']

export default function Page() {
  return (
    <InfoPage
      section="parents"
      path="/school-timings"
      title="School Timings"
      text={`Office hours: ${site.officeHours}`}
      image={photos.ground.src}
      variant="split"
    >
      <Section>
        <SectionHeading eyebrow="Admissions office" title="Weekly timetable" />
        <ul className="grid gap-3 sm:grid-cols-5">
          {week.map((day, index) => (
            <li
              key={day}
              data-reveal
              className={cn('p-5 text-center text-white', index % 2 ? 'bg-peacock' : 'bg-navy')}
            >
              <p className="text-xs font-bold tracking-widest text-amber-300 uppercase">{day}</p>
              <p className="mt-3 font-serif text-3xl">9:00</p>
              <p className="text-xs text-white/60">to</p>
              <p className="font-serif text-3xl">1:00</p>
            </li>
          ))}
        </ul>
      </Section>
      <ImageTextSection
        eyebrow="Student timings"
        title="Ask for your child’s class"
        images={[photos.courtyard, photos.bus]}
        className="bg-surface"
      >
        <Notice title="Class-wise timings" className="bg-white">
          <p>
            Arrival and dispersal timings are not published online yet. Please confirm them with the school on{' '}
            {site.phones[0]}.
          </p>
        </Notice>
      </ImageTextSection>
    </InfoPage>
  )
}
