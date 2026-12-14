import Link from 'next/link'
import { Bell } from '@/components/ui/color-icons'
import type { NewsItem } from '@/lib/news'
import { cn, formatDate, repeatTo } from '@/lib/utils'

/** Vertically scrolling news list. Pauses on hover or keyboard focus. */
export function NewsTicker({ items }: { items: NewsItem[] }) {
  const run = repeatTo(items, 8)
  return (
    <aside
      aria-label="News and events"
      className="flex h-[30rem] flex-col border border-line bg-white lg:h-auto lg:min-h-[36rem]"
    >
      <h2 className="flex items-center gap-3 bg-navy px-5 py-4 text-xl text-white">
        <Bell aria-hidden className="size-5" /> News &amp; Events
      </h2>
      <div className="relative flex-1 overflow-hidden motion-reduce:overflow-y-auto">
        <div className="absolute inset-x-0 top-0 animate-marquee-y focus-within:[animation-play-state:paused] hover:[animation-play-state:paused] motion-reduce:animate-none">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy === 1}
              inert={copy === 1}
              className={cn(copy === 1 && 'motion-reduce:hidden')}
            >
              {run.map((item, index) => (
                <li
                  key={index}
                  aria-hidden={index >= items.length || undefined}
                  inert={index >= items.length || undefined}
                  className={cn('border-b border-line', index >= items.length && 'motion-reduce:hidden')}
                >
                  <Link href={item.href} className="block px-5 py-4 transition-colors hover:bg-surface">
                    <p className="text-[11px] font-bold tracking-wider text-muted uppercase">
                      {item.category} · {formatDate(item.date)}
                    </p>
                    <p className="mt-1 line-clamp-2 text-sm leading-snug font-bold text-navy">{item.title}</p>
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <Link
        href="/news-events"
        className="border-t border-line px-5 py-3.5 text-center text-sm font-bold text-navy hover:bg-surface"
      >
        View all news &amp; events
      </Link>
    </aside>
  )
}
