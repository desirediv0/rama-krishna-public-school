import { DataPage } from '@/components/admin/data-page'
import { albums } from '@/lib/gallery'

export const metadata = { title: 'Gallery' }

export default function Page() {
  return (
    <DataPage
      title="Gallery"
      text="Event albums shown on the website."
      action="Add album"
      fileField="Photographs"
      columns={['Album', 'Year', 'Photos']}
      rows={albums.map((album) => ({
        id: album.slug,
        cells: [album.title, String(album.year), String(album.photos.length)],
      }))}
    />
  )
}
