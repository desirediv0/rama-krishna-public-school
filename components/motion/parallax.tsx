'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { cn } from '@/lib/utils'

/** Moves its content slightly slower than the page. Disabled for reduced motion. */
export function Parallax({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const element = ref.current
      if (!element) return
      gsap.fromTo(
        element.firstElementChild,
        { yPercent: -6, scale: 1.14 },
        { yPercent: 6, scale: 1.14, ease: 'none', scrollTrigger: { trigger: element, scrub: true } },
      )
    })
    return () => media.revert()
  }, [])

  return (
    <div ref={ref} className={cn('overflow-hidden', className)}>
      <div className="relative size-full">{children}</div>
    </div>
  )
}
