import { notFound } from 'next/navigation'
import { PhotoGrid } from '@/components/gallery/photo-grid'
import { EventFacts, PosterImage } from '@/components/news/event'
import { TextLink } from '@/components/ui/button'
import { PageHero } from '@/components/ui/page-hero'
import { Prose, Section } from '@/components/ui/section'
import { getAlbum } from '@/lib/gallery'
import { pageMeta } from '@/lib/metadata'
import { newsDetails } from '@/lib/news'
import { formatDate } from '@/lib/utils'

type Props = { params: Promise<{ slug: string }> }

const find = async (params: Props['params']) => {
  const { slug } = await params
  return newsDetails.find((item) => item.slug === slug)
}

export const dynamicParams = false
export const generateStaticParams = () => newsDetails.map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: Props) {
  const item = await find(params)
  return item ? pageMeta(item.title, item.summary.slice(0, 155), item.href, item.image) : {}
}

export default async function Page({ params }: Props) {
  const item = await find(params)
  if (!item) notFound()
  const album = item.gallery ? getAlbum(item.gallery) : undefined

  return (
    <>
      <PageHero
        title={item.title}
        text={`${item.category} · ${formatDate(item.date)}`}
        // A poster would be cropped behind the title, so it is shown whole below instead.
        image={item.poster ? undefined : item.image}
        crumbs={[{ label: 'News & Events', href: '/news-events' }, { label: item.title }]}
      />
      <Section containerClassName={item.poster ? 'max-w-6xl' : 'max-w-4xl'}>
        {item.poster ? (
          <div className="grid items-start gap-8 md:grid-cols-[minmax(0,2fr)_3fr] lg:gap-12">
            <div className="relative aspect-2/3 border border-line">
              <PosterImage
                src={item.image!}
                alt={`Poster: ${item.title}`}
                sizes="(min-width:768px) 40vw, 100vw"
                priority
              />
            </div>
            <article>
              {item.facts && <EventFacts facts={item.facts} className="border-y border-line" />}
              <Prose paragraphs={item.body} className="mt-6" />
            </article>
          </div>
        ) : (
          <article>
            <Prose paragraphs={item.body} />
          </article>
        )}
        {album && (
          <div className="mt-12">
            <h2 className="mb-6 text-2xl text-navy">Event photographs</h2>
            <PhotoGrid photos={album.photos} title={album.title} />
          </div>
        )}
        <p className="mt-10">
          <TextLink href="/news-events">All news &amp; events</TextLink>
        </p>
      </Section>
    </>
  )
}
