import albumsData from './data/albums.json'
import images from './data/images.json'

export type Photo = { src: string; width: number; height: number }
export type Album = {
  id: number
  slug: string
  title: string
  year: number
  published: string
  description: string
  photos: Photo[]
}

export const albums = albumsData as Album[]
export const photoCount = albums.reduce((total, album) => total + album.photos.length, 0)
export const getAlbum = (slug: string) => albums.find((album) => album.slug === slug)

export const blocks = [
  { id: 'kilkari', name: 'Kilkari Block', classes: 'Montessori / Pre-Primary' },
  { id: 'srijan', name: 'Srijan Block', classes: 'Classes I–V' },
  { id: 'pragati', name: 'Pragati Block', classes: 'Classes VI–VIII' },
  { id: 'lakshya', name: 'Lakshya Block', classes: 'Classes IX–XII' },
] as const

export type BlockId = (typeof blocks)[number]['id']

// The old website does not say which block an album belongs to. Add entries here
// once the school confirms, for example: 'graduation-ceremony': ['kilkari']
export const albumBlocks: Record<string, BlockId[]> = {}

export const isWide = (photo: Photo) => photo.width > photo.height * 1.25

export function coverOf(album: Album) {
  const wide = album.photos.filter(isWide)
  const pool = wide.length ? wide : album.photos
  return pool[Math.floor(pool.length / 2)]
}

/** 30 home slider photos: the old site's slider first, then one photo per recent event. */
export const heroSlides = [
  // slide 10 repeats slide 3 on the old site
  ...images.slider.slice(0, 9).map((photo) => ({ ...photo, caption: 'Life at Rama Krishna Public School' })),
  ...albums
    .flatMap((album) => {
      const cover = coverOf(album)
      return cover && isWide(cover) ? [{ ...cover, caption: album.title }] : []
    })
    .slice(0, 21),
]
