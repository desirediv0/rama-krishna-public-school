'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/**
 * GSAP scroll effects for everything inside, chosen with data attributes:
 * data-reveal (fade up, staggered), data-clip (image wipe), data-parallax="8" (drift),
 * data-slide="-12" (horizontal movement). Nothing runs when reduced motion is preferred.
 */
export function ScrollFx({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const media = gsap.matchMedia(ref)

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const all = (selector: string) => gsap.utils.toArray<HTMLElement>(selector, ref.current)

      gsap.set(all('[data-reveal]'), { opacity: 0, y: 36 })
      ScrollTrigger.batch(all('[data-reveal]'), {
        start: 'top 90%',
        once: true,
        onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.8, stagger: 0.09, ease: 'power3.out' }),
      })

      all('[data-clip]').forEach((element) => {
        gsap.fromTo(
          element,
          { clipPath: 'inset(0 0 100% 0)' },
          {
            clipPath: 'inset(0 0 0% 0)',
            duration: 1.1,
            ease: 'power4.inOut',
            scrollTrigger: { trigger: element, start: 'top 85%', once: true },
          },
        )
      })

      const scrub = (element: HTMLElement) => ({ trigger: element.parentElement, scrub: 0.6 })

      all('[data-parallax]').forEach((element) => {
        const amount = Number(element.dataset.parallax)
        gsap.fromTo(element, { yPercent: -amount }, { yPercent: amount, ease: 'none', scrollTrigger: scrub(element) })
      })

      all('[data-slide]').forEach((element) => {
        const amount = Number(element.dataset.slide)
        gsap.fromTo(
          element,
          { xPercent: amount < 0 ? 0 : -amount },
          { xPercent: amount < 0 ? amount : 0, ease: 'none', scrollTrigger: scrub(element) },
        )
      })
    })

    return () => media.revert()
  }, [])

  return <div ref={ref}>{children}</div>
}
