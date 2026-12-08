import Image from 'next/image'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { ButtonLink } from './button'
import { Container } from './section'

type Crumb = { label: string; href?: string }

export type HeroProps = {
  title: string
  text?: string
  crumbs: Crumb[]
  image?: string
  /** photo: cinematic · split: text beside image · overlap: layered images · band: compact editorial · plain */
  variant?: 'photo' | 'split' | 'overlap' | 'band' | 'plain'
  /** Second image for the overlap variant. */
  inset?: string
  label?: string
  cta?: { href: string; label: string }
}

export function Breadcrumbs({ items, light }: { items: Crumb[]; light?: boolean }) {
  const all: Crumb[] = [{ label: 'Home', href: '/' }, ...items]
  return (
    <nav aria-label="Breadcrumb">
      <ol
        className={cn(
          'flex flex-wrap items-center gap-1.5 text-xs font-semibold',
          light ? 'text-white/75' : 'text-muted',
        )}
      >
        {all.map((item, index) => (
          <li key={item.label} className="flex items-center gap-1.5">
            {item.href ? (
              <Link href={item.href} className="hover:underline">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page">{item.label}</span>
            )}
            {index < all.length - 1 && <ChevronRight aria-hidden className="size-3" />}
          </li>
        ))}
      </ol>
    </nav>
  )
}

function Photo({ src, sizes, className }: { src: string; sizes: string; className?: string }) {
  return (
    <Image
      src={src}
      alt=""
      fill
      loading="eager"
      fetchPriority="high"
      sizes={sizes}
      className={cn('object-cover', className)}
    />
  )
}

export function PageHero({
  title,
  text,
  crumbs,
  image,
  inset,
  label = crumbs[0]?.label,
  cta,
  variant = image ? 'photo' : 'band',
}: HeroProps) {
  const light = variant === 'photo' || variant === 'band' || variant === 'overlap'
  const copy = (
    <div className="animate-rise">
      <Breadcrumbs items={crumbs} light={light} />
      <p
        className={cn(
          'mt-5 text-[11px] font-extrabold tracking-[0.25em] uppercase',
          light ? 'text-amber-300' : 'text-peacock',
        )}
      >
        {label}
      </p>
      <h1
        className={cn(
          'mt-2 max-w-3xl text-4xl leading-[1.08] sm:text-5xl lg:text-6xl',
          light ? 'text-white' : 'text-navy',
        )}
      >
        {title}
      </h1>
      {text && (
        <p className={cn('mt-4 max-w-2xl leading-relaxed sm:text-lg', light ? 'text-white/85' : 'text-muted')}>
          {text}
        </p>
      )}
      {cta && (
        <ButtonLink href={cta.href} variant={light ? 'light' : 'primary'} className="mt-6">
          {cta.label}
        </ButtonLink>
      )}
    </div>
  )

  if (variant === 'split' && image)
    return (
      <header className="grid bg-surface lg:grid-cols-2 print:hidden">
        <div className="self-center px-5 py-10 sm:px-8 lg:py-16 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">
          {copy}
        </div>
        <div className="relative min-h-64 overflow-hidden sm:min-h-96 lg:[clip-path:polygon(12%_0,100%_0,100%_100%,0_100%)]">
          <Photo src={image} sizes="(min-width:1024px) 50vw, 100vw" className="animate-kenburns" />
        </div>
      </header>
    )

  if (variant === 'overlap' && image)
    return (
      <header className="overflow-hidden bg-linear-to-br from-navy to-navy-dark print:hidden">
        <Container className="grid items-center gap-8 py-10 lg:grid-cols-[1fr_1.05fr] lg:py-14">
          {copy}
          <div className="relative pb-8 sm:pl-10">
            <div className="relative aspect-3/2 border-4 border-white/90">
              <Photo src={image} sizes="(min-width:1024px) 45vw, 100vw" />
            </div>
            {inset && (
              <div className="absolute bottom-0 left-0 hidden aspect-square w-40 border-4 border-white shadow-2xl sm:block lg:w-52">
                <Photo src={inset} sizes="13rem" />
              </div>
            )}
          </div>
        </Container>
      </header>
    )

  return (
    <header
      className={cn(
        'relative isolate overflow-hidden print:hidden',
        light ? 'bg-navy' : 'border-b border-line bg-white',
      )}
    >
      {variant === 'photo' && image && (
        <>
          <Photo src={image} sizes="100vw" className="-z-20 animate-kenburns" />
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-linear-to-r from-navy-dark/95 via-navy-dark/70 to-navy-dark/25"
          />
        </>
      )}
      {variant === 'band' && (
        <div aria-hidden className="absolute -top-24 -right-24 -z-10 size-96 rounded-full border-48 border-white/5" />
      )}
      <Container className={variant === 'photo' ? 'py-16 sm:py-24 lg:py-28' : 'py-10 sm:py-14'}>{copy}</Container>
    </header>
  )
}
