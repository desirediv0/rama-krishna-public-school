'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { useState } from 'react'
import { Images } from '@/components/ui/color-icons'
import { buttonClass } from '@/components/ui/button'
import { Notice } from '@/components/ui/section'
import { cn } from '@/lib/utils'

export type AlbumCard = { slug: string; title: string; year: number; count: number; cover: string; blocks: string[] }
type Block = { id: string; name: string; classes: string }

const PAGE = 12

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        'border px-4 py-2 text-xs font-bold transition-colors',
        active ? 'border-navy bg-navy text-white' : 'border-line text-navy hover:border-navy',
      )}
    >
      {children}
    </button>
  )
}

export function AlbumExplorer({ albums, blocks }: { albums: AlbumCard[]; blocks: readonly Block[] }) {
  // The selected block lives in the address (?block=kilkari) so the header dropdown can open it.
  const block = useSearchParams().get('block')
  const [year, setYear] = useState<number | null>(null)
  const [limit, setLimit] = useState(PAGE)
  const years = [...new Set(albums.map((album) => album.year))].sort((a, b) => b - a)
  const filtered = albums.filter((album) => (!block || album.blocks.includes(block)) && (!year || album.year === year))

  const select = (nextBlock: string | null, nextYear: number | null) => {
    window.history.replaceState(null, '', nextBlock ? `/gallery?block=${nextBlock}` : '/gallery')
    setYear(nextYear)
    setLimit(PAGE)
  }

  return (
    <>
      <div className="mb-10 space-y-4 border-b border-line pb-8">
        <div role="group" aria-label="Filter by block and classes" className="flex flex-wrap gap-2">
          <Chip active={!block} onClick={() => select(null, year)}>
            All Blocks
          </Chip>
          {blocks.map((item) => (
            <Chip key={item.id} active={block === item.id} onClick={() => select(item.id, year)}>
              {item.name} <span className="font-normal opacity-75">· {item.classes}</span>
            </Chip>
          ))}
        </div>
        <div role="group" aria-label="Filter by year" className="flex flex-wrap gap-2">
          <Chip active={!year} onClick={() => select(block, null)}>
            All Years
          </Chip>
          {years.map((item) => (
            <Chip key={item} active={year === item} onClick={() => select(block, item)}>
              {item}
            </Chip>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <Notice title="No albums in this selection yet">
          <p className="mb-4">
            Photographs have not been sorted into this block yet. All school events are available under All Blocks.
          </p>
          <button type="button" onClick={() => select(null, null)} className={buttonClass('primary')}>
            Show all events
          </button>
        </Notice>
      ) : (
        <ul className="columns-1 gap-5 sm:columns-2 lg:columns-3">
          {filtered.slice(0, limit).map((album, index) => (
            <li key={album.slug} className="mb-5 animate-rise break-inside-avoid">
              <Link href={`/gallery/${album.slug}`} className="group block">
                <div
                  className={cn(
                    'relative overflow-hidden bg-surface',
                    ['aspect-4/3', 'aspect-3/4', 'aspect-square'][index % 3],
                  )}
                >
                  <Image
                    src={album.cover}
                    alt={album.title}
                    fill
                    sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute right-0 bottom-0 flex items-center gap-1.5 bg-navy px-3 py-1.5 text-xs font-bold text-white">
                    <Images aria-hidden className="size-3.5" /> {album.count}
                  </span>
                </div>
                <h2 className="mt-3 text-lg text-navy group-hover:underline">{album.title}</h2>
                <p className="text-xs text-muted">{album.year}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
      {filtered.length > limit && (
        <div className="mt-10 text-center">
          <button type="button" onClick={() => setLimit(limit + PAGE)} className={buttonClass('outline')}>
            Load more events ({filtered.length - limit})
          </button>
        </div>
      )}
    </>
  )
}
