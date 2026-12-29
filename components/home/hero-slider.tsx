'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { GraduationCap } from '@/components/ui/color-icons'
import { ButtonLink } from '@/components/ui/button'
import { Container } from '@/components/ui/section'
import { site } from '@/lib/site'

type Slide = { src: string; caption: string }

const control =
  'grid size-10 place-items-center border border-white/40 transition-colors hover:bg-white hover:text-navy'

const rise = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
}

export function HeroSlider({ slides, inset }: { slides: Slide[]; inset: string }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduced = useReducedMotion()
  const go = (step: number) => setIndex((current) => (current + step + slides.length) % slides.length)

  useEffect(() => {
    if (paused || reduced) return
    const timer = setTimeout(() => setIndex((current) => (current + 1) % slides.length), 5500)
    return () => clearTimeout(timer)
  }, [index, paused, reduced, slides.length])

  const slide = slides[index]

  return (
    <section
      aria-roledescription="carousel"
      aria-label="School photographs"
      className="relative isolate flex flex-col overflow-hidden bg-navy-dark text-white lg:min-h-[max(34rem,calc(100svh-11.5rem))]"
    >
      <AnimatePresence initial={false}>
        <motion.div
          key={slide.src}
          className="absolute inset-0 -z-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1 }}
        >
          <Image
            src={slide.src}
            alt={slide.caption}
            fill
            sizes="100vw"
            loading="eager"
            fetchPriority={index === 0 ? 'high' : 'auto'}
            className="animate-kenburns object-cover"
          />
        </motion.div>
      </AnimatePresence>
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-navy-dark/70 lg:bg-transparent lg:bg-linear-to-r lg:from-navy-dark lg:via-navy-dark/70 lg:to-navy-dark/5"
      />

      <Container className="grid flex-1 items-center gap-8 py-10 lg:grid-cols-[1.25fr_1fr] lg:py-8">
        <motion.div initial="hidden" animate="show" transition={{ staggerChildren: 0.12 }}>
          <motion.p
            variants={rise}
            className="inline-flex items-center gap-2.5 bg-white px-5 py-2.5 text-sm font-extrabold tracking-widest text-navy uppercase sm:px-6 sm:py-3 sm:text-base"
          >
            <GraduationCap aria-hidden className="size-5" /> Admission Open {site.session}
          </motion.p>
          <motion.h1 variants={rise} className="mt-5 text-[2.6rem] leading-[1.05] sm:text-6xl xl:text-[4rem]">
            Where curiosity grows into <em className="text-amber-300">confidence</em>
          </motion.h1>
          <motion.p variants={rise} className="mt-5 max-w-xl leading-relaxed text-white/85 sm:text-lg">
            A beautiful, open, co-educational English-medium campus in Sector 69, Gurugram, very close to the Aravalli
            Hills.
          </motion.p>
          <motion.div variants={rise} className="mt-7 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/about-campus" variant="light">
              Explore Our Campus
            </ButtonLink>
            <ButtonLink href="/admission-enquiry" variant="ghostLight">
              Admission Enquiry
            </ButtonLink>
          </motion.div>
        </motion.div>

        <motion.div
          className="relative mx-auto hidden h-[27rem] w-full max-w-md lg:block"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
        >
          <div aria-hidden className="absolute top-0 right-0 h-80 w-64 rounded-t-full border border-amber-300/70" />
          <div className="absolute top-4 right-4 h-96 w-64 overflow-hidden rounded-t-full border-4 border-white shadow-2xl">
            <Image
              src={inset}
              alt="Students at an art and craft activity"
              fill
              sizes="16rem"
              className="object-cover"
            />
          </div>
          <motion.div
            className="absolute bottom-4 left-0 bg-white p-5 text-ink shadow-2xl"
            animate={reduced ? undefined : { y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <p className="text-[11px] font-extrabold tracking-widest text-peacock uppercase">Session {site.session}</p>
            <p className="mt-1 font-serif text-xl leading-snug whitespace-nowrap text-navy">
              No Admission Charges,
              <br />
              No Annual Charges
            </p>
            <p className="mt-2 text-xs text-muted">Pay only composite fees.</p>
          </motion.div>
          <p className="absolute top-10 left-2 border border-white/30 bg-navy-dark/70 px-4 py-3 text-center backdrop-blur-sm">
            <span className="block font-serif text-2xl">CBSE</span>
            <span className="text-[11px] text-white/75">curriculum</span>
          </p>
        </motion.div>
      </Container>

      <Container className="pb-4">
        <div className="flex items-center justify-between gap-4 border-t border-white/25 pt-3">
          <p aria-live={paused ? 'polite' : 'off'} className="min-w-0 truncate text-xs text-white/80 sm:text-sm">
            <span className="mr-3 font-bold tabular-nums">
              {String(index + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
            </span>
            {slide.caption}
          </p>
          <div className="flex shrink-0 gap-1.5">
            <button type="button" className={control} onClick={() => go(-1)} aria-label="Previous photo">
              <ChevronLeft aria-hidden className="size-5" />
            </button>
            <button
              type="button"
              className={control}
              onClick={() => setPaused(!paused)}
              aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
            >
              {paused ? <Play aria-hidden className="size-4" /> : <Pause aria-hidden className="size-4" />}
            </button>
            <button type="button" className={control} onClick={() => go(1)} aria-label="Next photo">
              <ChevronRight aria-hidden className="size-5" />
            </button>
          </div>
        </div>
      </Container>
    </section>
  )
}
