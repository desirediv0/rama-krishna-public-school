import Image from 'next/image'
import type { NewsItem } from '@/lib/news'
import { cn } from '@/lib/utils'

/**
 * Shows a poster whole, whatever the shape of the box: any space left around it is filled with
 * a blurred copy. The parent must be positioned and sized.
 */
export function PosterImage({
  src,
  alt = '',
  sizes,
  priority,
  className,
}: {
  src: string
  alt?: string
  sizes: string
  priority?: boolean
  className?: string
}) {
  return (
    <span className={cn('absolute inset-0 block overflow-hidden', className)}>
      <Image src={src} alt="" fill sizes="10vw" className="scale-110 object-cover blur-2xl brightness-75" />
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-contain" />
    </span>
  )
}

/** Date, time, venue and the other key details of an event. */
export function EventFacts({
  facts,
  light,
  className,
}: {
  facts: NonNullable<NewsItem['facts']>
  light?: boolean
  className?: string
}) {
  return (
    <dl className={cn('divide-y text-sm', light ? 'divide-white/15' : 'divide-line', className)}>
      {facts.map(([label, value]) => (
        <div key={label} className="grid grid-cols-[5.5rem_1fr] gap-3 py-2.5">
          <dt className={cn('font-bold', light ? 'text-amber-300' : 'text-navy')}>{label}</dt>
          <dd className={cn('break-words', light ? 'text-white/85' : 'text-ink/80')}>{value}</dd>
        </div>
      ))}
    </dl>
  )
}
