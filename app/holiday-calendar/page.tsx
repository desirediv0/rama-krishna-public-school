import { ImageGallery } from '@/components/sections/blocks'
import { InfoPage } from '@/components/sections/info-page'
import { Notice, Section, SectionHeading } from '@/components/ui/section'
import { pageMeta } from '@/lib/metadata'
import { photos } from '@/lib/photos'
import { cn } from '@/lib/utils'

export const metadata = pageMeta('Holiday Calendar', 'Academic session and vacation period.', '/holiday-calendar')

// The academic session runs April to March.
const months = [
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
  'January',
  'February',
  'March',
]

const notes: Record<string, { text: string; style: string }> = {
  May: { text: 'Vacation from 31 May', style: 'bg-amber-100' },
  June: { text: 'Vacation', style: 'bg-amber-100' },
  July: { text: 'Vacation until 1 July', style: 'bg-amber-100' },
  November: { text: 'Admissions open', style: 'bg-surface' },
  December: { text: 'Admissions open', style: 'bg-surface' },
  January: { text: 'Admissions open', style: 'bg-surface' },
  February: { text: 'Admissions open', style: 'bg-surface' },
  March: { text: 'Admissions open', style: 'bg-surface' },
}

export default function Page() {
  return (
    <InfoPage
      section="parents"
      path="/holiday-calendar"
      title="Holiday Calendar"
      text="The school year at a glance."
      image={photos.janmashtami.src}
      inset={photos.excursion.src}
      variant="overlap"
    >
      <Section>
        <SectionHeading eyebrow="Academic session: April to March" title="Year planner" />
        <ol className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {months.map((month) => (
            <li key={month} data-reveal className={cn('min-h-28 border border-line p-4', notes[month]?.style)}>
              <h3 className="text-xl text-navy">{month}</h3>
              <p className="mt-2 text-xs font-bold text-peacock">{notes[month]?.text}</p>
            </li>
          ))}
        </ol>
        <Notice title="Date-wise holiday list" className="mt-6">
          <p>
            Vacation period: 31 May to 1 July. The detailed holiday list will be published here; holiday notices are
            also shared through school circulars.
          </p>
        </Notice>
      </Section>
      <Section className="pt-0 sm:pt-0 lg:pt-0">
        <SectionHeading eyebrow="Celebrations" title="Festivals we celebrate together" />
        <ImageGallery
          images={[photos.janmashtami, photos.ramgatha, photos.graduation, photos.rampwalk, photos.choir]}
        />
      </Section>
    </InfoPage>
  )
}
