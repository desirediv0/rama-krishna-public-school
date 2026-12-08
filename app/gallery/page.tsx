import { Suspense } from 'react'
import { AlbumExplorer } from '@/components/gallery/album-explorer'
import { CtaBand } from '@/components/ui/cta-band'
import { PageHero } from '@/components/ui/page-hero'
import { Section } from '@/components/ui/section'
import { albumBlocks, albums, blocks, coverOf, photoCount } from '@/lib/gallery'
import { pageMeta } from '@/lib/metadata'

export const metadata = pageMeta('Gallery', 'Event-wise photo gallery of Rama Krishna Public School.', '/gallery')

export default function Page() {
  const cards = albums.map((album) => ({
    slug: album.slug,
    title: album.title,
    year: album.year,
    count: album.photos.length,
    cover: coverOf(album).src,
    blocks: albumBlocks[album.slug] ?? [],
  }))

  return (
    <>
      <PageHero
        title="School Gallery"
        image="/images/gallery/graduation-ceremony/14.webp"
        inset="/images/gallery/ramgatha/9.webp"
        variant="overlap"
        text={`${photoCount} photographs from ${albums.length} events and celebrations.`}
        crumbs={[{ label: 'Gallery' }]}
      />
      <Section>
        <div id="albums" className="scroll-mt-40" />
        <Suspense>
          <AlbumExplorer albums={cards} blocks={blocks} />
        </Suspense>
      </Section>
      <CtaBand />
    </>
  )
}
