import { DataPage } from '@/components/admin/data-page'
import { academicDocuments, circulars } from '@/lib/documents'
import { formatDate } from '@/lib/utils'

export const metadata = { title: 'Circulars' }

export default function Page() {
  return (
    <DataPage
      title="Circulars"
      text="PDF circulars and academic documents."
      action="Upload PDF"
      fileField="PDF file"
      columns={['Title', 'Date']}
      rows={[...circulars, ...academicDocuments].map((doc) => ({
        id: doc.file,
        cells: [doc.title, doc.date ? formatDate(doc.date) : '—'],
      }))}
    />
  )
}
