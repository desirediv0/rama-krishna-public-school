'use client'

import Image from 'next/image'
import { useState } from 'react'
import type { Photo } from '@/lib/gallery'
import { Lightbox } from './lightbox'

export function PhotoGrid({ photos, title }: { photos: Photo[]; title: string }) {
  const [active, setActive] = useState<number | null>(null)
  return (
    <>
      <ul className="columns-2 gap-3 md:columns-3 lg:columns-4">
        {photos.map((photo, index) => (
          <li key={photo.src} className="mb-3 break-inside-avoid">
            <button
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Open photo ${index + 1} of ${title}`}
              className="group block w-full overflow-hidden bg-surface"
            >
              <Image
                src={photo.src}
                alt={`${title}, photo ${index + 1}`}
                width={photo.width}
                height={photo.height}
                sizes="(min-width:1024px) 25vw, (min-width:768px) 33vw, 50vw"
                className="h-auto w-full transition-all duration-500 group-hover:scale-105 group-hover:brightness-90"
              />
            </button>
          </li>
        ))}
      </ul>
      <Lightbox photos={photos} title={title} index={active} onChange={setActive} />
    </>
  )
}
