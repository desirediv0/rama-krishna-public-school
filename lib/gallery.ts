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
export const albumBlocks: Record<string, BlockId[]> = {
  'annual-sports-meet-lakshya-block': ['lakshya'],
  'art-and-craft-pragati-block': ['pragati'],
  'game-stalls-pragati-block': ['pragati'],
  'annual-sports-meet-pragati-block': ['pragati'],
  'science-exhibition-pragati-block': ['pragati'],
  'science-exhibition-srijan-block': ['srijan'],
  'book-fair-srijan-block': ['srijan'],
  'ramgatha-kilkari-block': ['kilkari'],
}

export const isWide = (photo: Photo) => photo.width > photo.height * 1.25

export function coverOf(album: Album) {
  const wide = album.photos.filter(isWide)
  const pool = wide.length ? wide : album.photos
  return pool[Math.floor(pool.length / 2)]
}

const coverSlide = (slug: string) => {
  const album = getAlbum(slug)!
  return { src: coverOf(album).src, caption: album.title }
}

/** Home slider: the school building first, then the newest photos, then a few favourites. */
export const heroSlides = [
  { src: images.campus.campus.src, caption: 'Our campus in Sector 69, Gurugram' },
  { src: '/images/slider/sports-meet-winners-1.webp', caption: 'Annual Sports Meet winners' },
  { src: '/images/slider/teachers-and-staff.webp', caption: 'Our teachers and staff' },
  { src: '/images/slider/sports-meet-winners-2.webp', caption: 'Annual Sports Meet winners' },
  { src: '/images/slider/slide-8.webp', caption: 'Life at Rama Krishna Public School' },
  coverSlide('graduation-ceremony'),
  { src: '/images/slider/slide-1.webp', caption: 'Students observing plants' },
  coverSlide('trash-to-trend-rampwalk'),
]
