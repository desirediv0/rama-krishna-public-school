import { AnimatedImage } from '@/components/sections/blocks'
import { InfoPage } from '@/components/sections/info-page'
import { DocumentList } from '@/components/ui/document-list'
import { Eyebrow, Section } from '@/components/ui/section'
import { academicDocuments, circulars } from '@/lib/documents'
import { pageMeta } from '@/lib/metadata'
import { photos } from '@/lib/photos'

export const metadata = pageMeta(
  'Circulars & Notices',
  'View and download school circulars and academic documents.',
  '/circulars-notices',
)

const categories = [
  { title: 'Circulars', documents: circulars, photo: photos.courtyard },
  { title: 'Academic documents', documents: academicDocuments, photo: photos.library },
]

export default function Page() {
  return (
    <InfoPage
      section="parents"
      path="/circulars-notices"
      title="Circulars & Notices"
      text="Official communication from the school."
      variant="band"
    >
      {categories.map((category, index) => (
        <Section key={category.title} className={index % 2 ? 'bg-surface' : undefined}>
          <div className="grid items-start gap-8 lg:grid-cols-[18rem_1fr]">
            <div>
              <Eyebrow>{category.documents.length} PDF</Eyebrow>
              <h2 className="mt-3 mb-4 text-3xl text-navy">{category.title}</h2>
              <AnimatedImage {...category.photo} sizes="18rem" className="aspect-4/3" />
            </div>
            <DocumentList documents={category.documents} />
          </div>
        </Section>
      ))}
    </InfoPage>
  )
}
