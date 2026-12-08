'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCallback, useRef, useState } from 'react'
import { ArrowRight, ChevronDown, Menu } from 'lucide-react'
import { Mail, Phone } from '@/components/ui/color-icons'
import { Container } from '@/components/ui/section'
import { navigation, site, telHref, type NavItem } from '@/lib/site'
import { cn } from '@/lib/utils'
import { Logo } from './logo'
import { MobileMenu } from './mobile-menu'
import { SocialIcons } from './social-icons'

const isActive = (item: NavItem, pathname: string) => {
  if (item.children)
    return (!!item.href && pathname.startsWith(item.href)) || item.children.some((child) => pathname === child.href)
  return item.href === '/' ? pathname === '/' : pathname.startsWith(item.href!)
}

function DesktopNav() {
  const pathname = usePathname()
  const [open, setOpen] = useState<string | null>(null)
  const hovering = useRef(false)

  return (
    <nav aria-label="Main navigation" className="hidden h-full items-center xl:flex">
      {navigation.map((item) => {
        const active = isActive(item, pathname)
        const linkClass = cn(
          'relative flex h-full items-center gap-1 px-2 text-sm font-bold whitespace-nowrap transition-colors after:absolute after:inset-x-2 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-navy after:transition-transform hover:text-navy hover:after:scale-x-100 2xl:px-2.5',
          active ? 'text-navy after:scale-x-100' : 'text-ink',
        )
        if (!item.children)
          return (
            <Link key={item.label} href={item.href!} className={linkClass} aria-current={active ? 'page' : undefined}>
              {item.label}
            </Link>
          )
        const expanded = open === item.label
        return (
          <div
            key={item.label}
            className="relative h-full"
            onPointerEnter={(event) => {
              if (event.pointerType !== 'mouse') return
              hovering.current = true
              setOpen(item.label)
            }}
            onPointerLeave={(event) => {
              if (event.pointerType !== 'mouse') return
              hovering.current = false
              setOpen(null)
            }}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setOpen(null)
            }}
            onKeyDown={(event) => {
              if (event.key !== 'Escape') return
              setOpen(null)
              event.currentTarget.querySelector('button')?.focus()
            }}
          >
            <button
              type="button"
              className={linkClass}
              aria-expanded={expanded}
              onClick={() => setOpen(expanded && !hovering.current ? null : item.label)}
            >
              {item.label}
              <ChevronDown aria-hidden className={cn('size-3.5 transition-transform', expanded && 'rotate-180')} />
            </button>
            <ul
              className={cn(
                'absolute top-full left-0 bg-white pb-2 shadow-xl transition-all duration-200',
                item.children.length > 10 ? 'grid w-[32rem] grid-cols-2' : 'w-64',
                expanded ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-2 opacity-0',
              )}
            >
              <li className="col-span-2 mb-2 bg-peacock font-serif text-base text-white">
                {item.href ? (
                  <Link href={item.href} onClick={() => setOpen(null)} className="block px-5 py-3 hover:underline">
                    All {item.label}
                  </Link>
                ) : (
                  <span className="block px-5 py-3">{item.label}</span>
                )}
              </li>
              {item.children.map((child) => (
                <li key={child.href}>
                  <Link
                    href={child.href}
                    onClick={() => setOpen(null)}
                    aria-current={pathname === child.href ? 'page' : undefined}
                    className={cn(
                      'block px-5 py-2.5 text-sm font-semibold transition-all hover:bg-surface hover:pl-6 hover:text-navy',
                      pathname === child.href ? 'bg-surface text-navy' : 'text-muted',
                    )}
                  >
                    {child.label}
                    {child.note && <span className="block text-xs font-normal">{child.note}</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )
      })}
    </nav>
  )
}

const topLinks = [
  { label: 'Public Disclosure', href: '/public-disclosure' },
  { label: 'Contact Us', href: '/contact' },
]

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = useCallback(() => setMenuOpen(false), [])

  return (
    <>
      <Link
        href="/admission-enquiry"
        className="block bg-peacock px-4 py-2 text-center text-sm font-extrabold tracking-wide text-white uppercase hover:underline print:hidden"
      >
        Admission Open {site.session} — Enquire now
      </Link>
      <div className="bg-navy text-xs text-white print:hidden">
        <Container className="flex min-h-9 items-center justify-between gap-4">
          <div className="flex items-center gap-5">
            <a href={telHref(site.phones[0])} className="flex items-center gap-1.5 hover:underline">
              <Phone aria-hidden className="size-3.5" /> {site.phones[0]}
            </a>
            <a href={`mailto:${site.email}`} className="hidden items-center gap-1.5 hover:underline sm:flex">
              <Mail aria-hidden className="size-3.5" /> {site.email}
            </a>
          </div>
          <div className="flex items-center gap-5">
            <ul className="hidden gap-5 md:flex">
              {topLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/85 hover:text-white hover:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <SocialIcons small className="gap-1 py-1" />
          </div>
        </Container>
      </div>
      <header className="sticky top-0 z-40 border-b border-line bg-white print:hidden">
        <Container className="flex h-24 items-center justify-between gap-3 sm:h-28">
          <Logo />
          <DesktopNav />
          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className="hidden min-h-11 items-center gap-2 bg-amber-300 px-3 text-xs font-extrabold tracking-wide whitespace-nowrap text-navy uppercase shadow-lg transition hover:-translate-y-0.5 hover:bg-amber-400 sm:flex sm:min-h-13 sm:px-6 sm:text-sm xl:px-3 2xl:px-5"
            >
              Enquire Now
              <ArrowRight aria-hidden className="hidden size-4 sm:block xl:hidden 2xl:block" />
            </Link>
            <button
              type="button"
              className="grid size-11 place-items-center border border-line text-navy xl:hidden"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
            >
              <Menu aria-hidden />
            </button>
          </div>
        </Container>
        <Link
          href="/contact"
          className="block bg-amber-300 py-2.5 text-center text-sm font-extrabold tracking-wide text-navy uppercase sm:hidden"
        >
          Enquire Now
        </Link>
      </header>
      <MobileMenu open={menuOpen} onClose={closeMenu} />
    </>
  )
}
