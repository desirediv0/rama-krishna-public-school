import { Check } from 'lucide-react'
import { CtaBand } from '@/components/ui/cta-band'
import { DocumentList } from '@/components/ui/document-list'
import { PageHero } from '@/components/ui/page-hero'
import { Section, SectionHeading } from '@/components/ui/section'
import { campusImages, curriculum } from '@/lib/content'
import { academicDocuments } from '@/lib/documents'
import { pageMeta } from '@/lib/metadata'

export const metadata = pageMeta(
  'Curriculum Details',
  'CBSE-pattern curriculum for all-round development.',
  '/curriculum',
)

export default function Page() {
  return (
    <>
      <PageHero
        title="Curriculum Details"
        text="A curriculum for the all-round development of our students."
        crumbs={[{ label: 'Curriculum' }]}
        image={campusImages['chemistry-lab'].src}
        variant="split"
      />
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
            <li key={point} className="flex gap-3 leading-7 text-ink/80">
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
        <SectionHeading eyebrow="Downloads" title="Academic documents" />
        <DocumentList documents={academicDocuments} />
      </Section>
      <CtaBand />
    </>
  )
}
