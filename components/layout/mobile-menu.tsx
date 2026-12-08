'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, X } from 'lucide-react'
import { buttonClass } from '@/components/ui/button'
import { useModal } from '@/components/ui/use-modal'
import { moreLinks, navigation, type NavItem } from '@/lib/site'
import { cn } from '@/lib/utils'

const items: NavItem[] = [...navigation, { label: 'More', children: moreLinks }]

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname()
  const [expanded, setExpanded] = useState<string | null>(null)
  const ref = useModal(open)

  // Close the drawer if the window grows to desktop width.
  useEffect(() => {
    const query = window.matchMedia('(min-width: 80rem)')
    const close = () => query.matches && onClose()
    query.addEventListener('change', close)
    return () => query.removeEventListener('change', close)
  }, [onClose])

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && onClose()}
      aria-label="Site menu"
      className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(22rem,88vw)] max-w-none overflow-hidden bg-white backdrop:bg-navy-dark/60"
    >
      <motion.div
        key={String(open)}
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="flex h-full flex-col"
      >
        <div className="flex items-center justify-between bg-navy px-5 py-4 text-white">
          <p className="font-serif text-lg">Menu</p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="grid size-10 place-items-center border border-white/30"
          >
            <X aria-hidden />
          </button>
        </div>
        <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto px-5 pb-6">
          {items.map((item) => {
            const isOpen = expanded === item.label
            return (
              <div key={item.label} className="border-b border-line">
                {item.children ? (
                  <>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setExpanded(isOpen ? null : item.label)}
                      className={cn(
                        'flex min-h-13 w-full items-center justify-between text-sm font-bold',
                        isOpen ? 'text-peacock' : 'text-navy',
                      )}
                    >
                      {item.label}
                      <ChevronDown aria-hidden className={cn('size-4 transition-transform', isOpen && 'rotate-180')} />
                    </button>
                    <div
                      className={cn(
                        'grid transition-all duration-300',
                        isOpen ? 'visible grid-rows-[1fr]' : 'invisible grid-rows-[0fr]',
                      )}
                    >
                      <ul className="overflow-hidden">
                        {(item.href
                          ? [{ label: `All ${item.label}`, href: item.href }, ...item.children]
                          : item.children
                        ).map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              onClick={onClose}
                              className={cn(
                                'block border-l-2 border-line py-2.5 pl-4 text-sm',
                                pathname === child.href ? 'border-navy font-bold text-navy' : 'text-muted',
                              )}
                            >
                              {child.label}
                              {child.note && <span className="block text-xs font-normal">{child.note}</span>}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </>
                ) : (
                  <Link
                    href={item.href!}
                    onClick={onClose}
                    className={cn(
                      'flex min-h-13 items-center text-sm font-bold text-navy',
                      pathname === item.href && 'underline underline-offset-4',
                    )}
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            )
          })}
          <Link href="/admission-enquiry" onClick={onClose} className={buttonClass('primary', 'mt-6 w-full')}>
            Admission Enquiry
          </Link>
        </nav>
      </motion.div>
    </dialog>
  )
}
