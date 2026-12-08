import { Dashboard } from '@/components/admin/dashboard'
import { academicDocuments, circulars } from '@/lib/documents'
import { albums, photoCount } from '@/lib/gallery'
import { news } from '@/lib/news'

export const metadata = { title: 'Dashboard' }

export default function Page() {
  const years = [...new Set(albums.map((album) => album.year))]
    .sort((a, b) => b - a)
    .map((year): [string, number] => [String(year), albums.filter((album) => album.year === year).length])

  return (
    <Dashboard
      counts={{
        albums: albums.length,
        photos: photoCount,
        news: news.length,
        documents: circulars.length + academicDocuments.length,
        years,
      }}
    />
  )
}
