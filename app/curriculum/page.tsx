import { Check } from 'lucide-react'
import { InfoPage } from '@/components/sections/info-page'
import { DocumentList } from '@/components/ui/document-list'
import { Section, SectionHeading } from '@/components/ui/section'
import { campusImages, curriculum } from '@/lib/content'
import { academicDocuments, circulars } from '@/lib/documents'
import { pageMeta } from '@/lib/metadata'

export const metadata = pageMeta(
  'Curriculum & Circulars',
  'CBSE curriculum, school circulars and academic documents.',
  '/curriculum',
)

export default function Page() {
  return (
    <InfoPage
      section="parents"
      path="/curriculum"
      title="Curriculum & Circulars"
      text="What we teach, and official communication from the school."
      image={campusImages['chemistry-lab'].src}
      variant="split"
    >
      <Section containerClassName="max-w-5xl">
        <p className="text-lg leading-9 text-ink/80">{curriculum.intro}</p>
        <ol className="mt-12 grid gap-4 md:grid-cols-3">
          {curriculum.stages.map((stage) => (
            <li key={stage.name} className="bg-navy p-7 text-white">
              <h2 className="text-xl">{stage.name}</h2>
              <p className="mt-2 text-sm text-white/75">{stage.range}</p>
            </li>
          ))}
        </ol>
        <h2 className="mt-14 text-3xl text-navy">Course structure</h2>
        <ul className="mt-6 space-y-3">
          {curriculum.points.map((point) => (
            <li key={point} className="flex gap-3 leading-7 text-ink/80 sm:text-lg">
              <Check aria-hidden className="mt-1.5 size-4 shrink-0 text-navy" /> {point}
            </li>
          ))}
        </ul>
        <h2 className="mt-12 text-3xl text-navy">Subjects</h2>
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {curriculum.subjects.map((subject) => (
            <li key={subject} className="border border-line p-4 text-sm font-bold text-navy">
              {subject}
            </li>
          ))}
        </ul>
      </Section>
      <Section className="bg-surface" containerClassName="max-w-5xl">
        <SectionHeading eyebrow="Downloads" title="Circulars & Notices" />
        <DocumentList documents={circulars} />
        <h2 className="mt-12 mb-6 text-3xl text-navy">Academic documents</h2>
        <DocumentList documents={academicDocuments} />
      </Section>
    </InfoPage>
  )
}
