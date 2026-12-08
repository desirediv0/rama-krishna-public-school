import Image from 'next/image'
import Link from 'next/link'
import { logo } from '@/lib/content'
import { site } from '@/lib/site'
import { cn } from '@/lib/utils'

export function Logo({ light }: { light?: boolean }) {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-2.5 sm:gap-3" aria-label={`${site.name} home`}>
      <span className={cn('grid place-items-center', light && 'rounded-sm bg-white p-1.5')}>
        <Image
          src={logo.src}
          alt=""
          width={logo.width}
          height={logo.height}
          loading="eager"
          className="h-20 w-auto sm:h-24"
        />
      </span>
      <span className="leading-tight">
        <span
          className={cn(
            'block font-serif text-lg leading-tight font-bold sm:text-[1.4rem]',
            light ? 'text-white' : 'text-navy',
          )}
        >
          Rama Krishna
        </span>
        <span
          className={cn(
            'block text-[11px] font-extrabold tracking-[0.18em] uppercase sm:text-[13px]',
            light ? 'text-white/70' : 'text-muted',
          )}
        >
          Public School
        </span>
      </span>
    </Link>
  )
}
