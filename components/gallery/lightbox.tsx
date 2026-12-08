'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useModal } from '@/components/ui/use-modal'
import type { Photo } from '@/lib/gallery'
import { cn } from '@/lib/utils'

const button =
  'hover:text-navy absolute z-10 grid size-11 place-items-center border border-white/40 bg-black/30 text-white transition-colors hover:bg-white'

export function Lightbox({
  photos,
  title,
  index,
  onChange,
}: {
  photos: Photo[]
  title: string
  index: number | null
  onChange: (index: number | null) => void
}) {
  const ref = useModal(index !== null)
  const step = (delta: number) => index !== null && onChange((index + delta + photos.length) % photos.length)
  const photo = index === null ? null : photos[index]

  return (
    <dialog
      ref={ref}
      aria-label={`${title} photo viewer`}
      onClose={() => onChange(null)}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') step(1)
        if (event.key === 'ArrowLeft') step(-1)
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-navy-dark text-white backdrop:bg-navy-dark/80"
    >
      {photo && index !== null && (
        <div className="relative size-full">
          <motion.div
            key={photo.src}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-x-3 top-18 bottom-20 sm:inset-x-20"
          >
            <Image src={photo.src} alt={`${title}, photo ${index + 1}`} fill sizes="100vw" className="object-contain" />
          </motion.div>
          <button
            type="button"
            className={cn(button, 'top-4 right-4')}
            onClick={() => onChange(null)}
            aria-label="Close viewer"
          >
            <X aria-hidden />
          </button>
          <button
            type="button"
            className={cn(button, 'bottom-4 left-4 sm:top-1/2 sm:bottom-auto')}
            onClick={() => step(-1)}
            aria-label="Previous photo"
          >
            <ChevronLeft aria-hidden />
          </button>
          <button
            type="button"
            className={cn(button, 'right-4 bottom-4 sm:top-1/2 sm:bottom-auto')}
            onClick={() => step(1)}
            aria-label="Next photo"
          >
            <ChevronRight aria-hidden />
          </button>
          <p aria-live="polite" className="absolute inset-x-20 bottom-7 truncate text-center text-sm">
            {index + 1} / {photos.length} · {title}
          </p>
        </div>
      )}
    </dialog>
  )
}
