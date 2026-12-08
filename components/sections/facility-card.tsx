import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { AnimatedImage } from '@/components/sections/blocks'
import type { Facility } from '@/lib/facilities'
import { facilityCovers, facilityDetails } from '@/lib/facility-details'

/** One facility with its photograph, or an icon panel of the same size when there is none. */
export function FacilityCard({ item }: { item: Facility }) {
  const { slug, name, icon: Icon } = item
  const image = item.image?.src ?? facilityCovers[slug]
  return (
    <Link
      href={`/facilities/${slug}`}
      className="group flex h-full flex-col border border-line bg-white text-left transition hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative">
        {image ? (
          <AnimatedImage src={image} alt={name} sizes="(min-width:1024px) 33vw, 100vw" className="aspect-4/3" />
        ) : (
          <div className="grid aspect-4/3 place-items-center bg-linear-to-br from-peacock to-navy">
            <Icon aria-hidden className="size-20 text-white/90 transition-transform group-hover:scale-110" />
          </div>
        )}
        <span className="absolute -bottom-5 left-5 grid size-11 place-items-center bg-white shadow-lg">
          <Icon aria-hidden className="size-5" />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5 pt-8">
        <h3 className="text-xl text-navy">{name}</h3>
        <p className="mt-2 flex-1 text-sm leading-7 text-muted">{facilityDetails[slug].tagline}</p>
        <span className="mt-4 flex items-center gap-2 text-sm font-bold text-peacock">
          Know more
          <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  )
}
