import { DataPage } from '@/components/admin/data-page'
import { news } from '@/lib/news'
import { formatDate } from '@/lib/utils'

export const metadata = { title: 'News & Events' }

export default function Page() {
  return (
    <DataPage
      title="News & Events"
      text="Notices, newsletters and event stories."
      action="Add news"
      fileField="Photograph"
      columns={['Title', 'Category', 'Date']}
      rows={news.map((item) => ({ id: item.slug, cells: [item.title, item.category, formatDate(item.date)] }))}
    />
  )
}
