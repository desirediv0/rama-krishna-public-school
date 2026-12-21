import { notFound } from 'next/navigation'
import { PhotoGrid } from '@/components/gallery/photo-grid'
import { TextLink } from '@/components/ui/button'
import { PageHero } from '@/components/ui/page-hero'
import { Section } from '@/components/ui/section'
import { albums, coverOf, getAlbum } from '@/lib/gallery'
import { pageMeta } from '@/lib/metadata'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => albums.map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: Props) {
  const album = getAlbum((await params).slug)
  if (!album) return {}
  return pageMeta(
    `${album.title} (${album.year}) Photos`,
    `Photographs from ${album.title} at Rama Krishna Public School.`,
    `/gallery/${album.slug}`,
    coverOf(album).src,
  )
}

export default async function Page({ params }: Props) {
  const album = getAlbum((await params).slug)
  if (!album) notFound()
  return (
    <>
      <PageHero
        variant="plain"
        title={album.title}
        text={`${album.year} · ${album.photos.length} ${album.photos.length === 1 ? 'photograph' : 'photographs'}`}
        crumbs={[{ label: 'Gallery', href: '/gallery' }, { label: album.title }]}
      />
      <Section className="pt-10 sm:pt-10 lg:pt-12">
        <PhotoGrid photos={album.photos} title={album.title} />
        <p className="mt-10">
          <TextLink href="/gallery">All events</TextLink>
        </p>
      </Section>
    </>
  )
}
