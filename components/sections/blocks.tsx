import Image from 'next/image'
import type { LucideIcon } from 'lucide-react'
import { Container, Eyebrow, Section } from '@/components/ui/section'
import { cn } from '@/lib/utils'

export type Shot = { src: string; alt: string }

/** Image with a wipe reveal and hover zoom. The parent gives it a size through className. */
export function AnimatedImage({
  src,
  alt,
  className,
  sizes = '(min-width:1024px) 50vw, 100vw',
}: Shot & { className?: string; sizes?: string }) {
  return (
    <div data-clip className={cn('group relative overflow-hidden bg-surface', className)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
    </div>
  )
}

/** Editorial text beside one image, or two overlapping images. */
export function ImageTextSection({
  eyebrow,
  title,
  images,
  reverse,
  className,
  children,
}: {
  eyebrow: string
  title: string
  images: Shot[]
  reverse?: boolean
  className?: string
  children: React.ReactNode
}) {
  const [main, second] = images
  return (
    <Section className={className}>
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
        <div data-reveal className={cn(reverse && 'lg:order-2')}>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="mt-3 text-3xl leading-tight text-navy sm:text-4xl">{title}</h2>
          <div className="mt-4 space-y-4 leading-8 text-ink/80 sm:text-lg">{children}</div>
        </div>
        <div className={cn('relative', second && 'pb-12 sm:pr-16')}>
          <AnimatedImage {...main} className="aspect-4/3" />
          {second && (
            <AnimatedImage
              {...second}
              className="absolute right-0 bottom-0 aspect-square w-2/5 border-4 border-white shadow-xl"
            />
          )}
        </div>
      </div>
    </Section>
  )
}

/** Editorial image grid: the first image is large. Use 3 or 5 images. */
export function ImageGallery({ images }: { images: Shot[] }) {
  return (
    <ul className="grid auto-rows-[9rem] grid-cols-2 gap-2 sm:auto-rows-[13rem] sm:gap-3 lg:grid-cols-4">
      {images.map((image, index) => (
        <li key={image.src} className={cn(index === 0 && 'col-span-2 row-span-2')}>
          <AnimatedImage {...image} className="h-full" />
        </li>
      ))}
    </ul>
  )
}

/** Strip of photographs that drifts sideways while scrolling. */
export function PhotoStrip({ images }: { images: Shot[] }) {
  return (
    <div className="overflow-x-auto py-3 motion-safe:overflow-hidden">
      <ul data-slide="-18" className="flex w-max gap-3 px-3">
        {images.map((image) => (
          <li key={image.src} className="relative h-44 w-64 shrink-0 sm:h-60 sm:w-96">
            <Image src={image.src} alt={image.alt} fill sizes="24rem" className="object-cover" />
          </li>
        ))}
      </ul>
    </div>
  )
}

export type Feature = { icon: LucideIcon; title: string; text: string }

export function FeatureList({ items, light }: { items: Feature[]; light?: boolean }) {
  return (
    <ul className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
      {items.map(({ icon: Icon, title, text }) => (
        <li key={title} data-reveal className={cn('border-t-2 py-5', light ? 'border-white/25' : 'border-navy')}>
          <Icon aria-hidden className={cn('size-8', light ? 'text-amber-300' : 'text-peacock')} />
          <h3 className={cn('mt-3 text-xl', light ? 'text-white' : 'text-navy')}>{title}</h3>
          <p className={cn('mt-2 text-sm leading-7', light ? 'text-white/75' : 'text-muted')}>{text}</p>
        </li>
      ))}
    </ul>
  )
}

/** Full-width quotation over a photograph. */
export function QuoteBand({ quote, by, image }: { quote: string; by: string; image: string }) {
  return (
    <section className="relative isolate overflow-hidden py-14 text-center text-white sm:py-20">
      <div data-parallax="8" className="absolute inset-x-0 -inset-y-12 -z-20">
        <Image src={image} alt="" fill sizes="100vw" className="object-cover" />
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-navy-dark/85" />
      <Container>
        <figure data-reveal>
          <blockquote className="mx-auto max-w-4xl font-serif text-2xl leading-relaxed sm:text-3xl">
            “{quote}”
          </blockquote>
          <figcaption className="mt-4 text-sm font-bold text-amber-300">{by}</figcaption>
        </figure>
      </Container>
    </section>
  )
}
