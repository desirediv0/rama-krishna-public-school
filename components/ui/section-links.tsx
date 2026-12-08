import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { NavLink } from '@/lib/site'
import { cn } from '@/lib/utils'

/** Content column with a list of sibling pages beside it. */
export function WithSidebar({
  title,
  links,
  current,
  children,
}: {
  title: string
  links: NavLink[]
  current: string
  children: React.ReactNode
}) {
  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_18rem]">
      <div className="min-w-0">{children}</div>
      <nav aria-label={title} className="h-fit border border-line lg:sticky lg:top-28 print:hidden">
        <h2 className="bg-peacock px-5 py-4 text-lg text-white">{title}</h2>
        <ul className="divide-y divide-line">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={link.href === current ? 'page' : undefined}
                className={cn(
                  'flex items-center justify-between px-5 py-3.5 text-sm font-semibold transition-colors hover:bg-surface',
                  link.href === current ? 'bg-surface text-navy' : 'text-muted',
                )}
              >
                {link.label}
                <ArrowUpRight aria-hidden className="size-4" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
