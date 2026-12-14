'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { PosterImage } from '@/components/news/event'
import { Megaphone } from '@/components/ui/color-icons'
import { buttonClass } from '@/components/ui/button'
import type { NewsItem } from '@/lib/news'
import { cn, formatDate } from '@/lib/utils'

const PAGE = 9

function NewsCard({ item, wide }: { item: NewsItem; wide: boolean }) {
  return (
    <Link href={item.href} className="group flex h-full flex-col border border-line bg-white">
      {item.image ? (
        <span className={cn('relative block overflow-hidden', wide ? 'aspect-2/1' : 'aspect-4/3')}>
          {item.poster ? (
            <PosterImage src={item.image} sizes="(min-width:1024px) 50vw, 100vw" />
          ) : (
            <Image
              src={item.image}
              alt=""
              fill
              sizes="(min-width:1024px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          )}
        </span>
      ) : (
        <span className="grid aspect-4/3 place-items-center bg-navy">
          <Megaphone aria-hidden className="size-14 text-amber-300" />
        </span>
      )}
      <span className="flex-1 p-5">
        <span className="text-xs font-bold text-peacock">
          {item.category} · {formatDate(item.date)}
        </span>
        <span className="mt-2 block font-serif text-xl leading-snug text-navy group-hover:underline">{item.title}</span>
        <span className="mt-2 line-clamp-2 text-sm text-muted">{item.summary}</span>
      </span>
    </Link>
  )
}

export function NewsList({ items }: { items: NewsItem[] }) {
  const [category, setCategory] = useState('All')
  const [limit, setLimit] = useState(PAGE)
  const categories = ['All', ...new Set(items.map((item) => item.category))]
  const filtered = items.filter((item) => category === 'All' || item.category === category)

  return (
    <>
      <div role="group" aria-label="Filter by category" className="mb-6 flex flex-wrap gap-2">
        {categories.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={category === name}
            onClick={() => {
              setCategory(name)
              setLimit(PAGE)
            }}
            className={cn(
              'border px-4 py-2 text-xs font-bold transition-colors',
              category === name ? 'border-navy bg-navy text-white' : 'border-line text-navy hover:border-navy',
            )}
          >
            {name}
          </button>
        ))}
      </div>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
        <AnimatePresence mode="popLayout" initial={false}>
          {filtered.slice(0, limit).map((item, index) => (
            <motion.li
              key={item.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className={index % 5 < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}
            >
              <NewsCard item={item} wide={index % 5 < 2} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      {filtered.length > limit && (
        <div className="mt-8 text-center">
          <button type="button" onClick={() => setLimit(limit + PAGE)} className={buttonClass('outline')}>
            Load more ({filtered.length - limit})
          </button>
        </div>
      )}
    </>
  )
}
