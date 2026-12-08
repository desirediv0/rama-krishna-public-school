import { PhotoGrid } from '@/components/gallery/photo-grid'
import { CtaBand } from '@/components/ui/cta-band'
import { PageHero } from '@/components/ui/page-hero'
import { Section } from '@/components/ui/section'
import images from '@/lib/data/images.json'
import { pageMeta } from '@/lib/metadata'

export const metadata = pageMeta(
  'Achievements',
  'Awards and recognition received by Rama Krishna Public School educators.',
  '/achievements',
)

export default function Page() {
  return (
    <>
      <PageHero
        title="Achievements & Laurels"
        text="Moments of recognition for our school and educators."
        crumbs={[{ label: 'Achievements' }]}
      />
      <Section>
        <PhotoGrid photos={images.achievements} title="Achievements" />
      </Section>
      <CtaBand />
    </>
  )
}
