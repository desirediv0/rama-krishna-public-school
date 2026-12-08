'use client'

import { useState } from 'react'
import { Download, Eye, X } from 'lucide-react'
import { FileText } from '@/components/ui/color-icons'
import type { SchoolDocument } from '@/lib/documents'
import { cn, formatDate } from '@/lib/utils'

const action =
  'border-line text-navy hover:bg-navy inline-flex min-h-10 flex-1 items-center justify-center gap-2 border px-4 text-xs font-bold transition-colors hover:text-white sm:flex-none'

export function DocumentList({ documents, preview = false }: { documents: SchoolDocument[]; preview?: boolean }) {
  const [open, setOpen] = useState<string | null>(preview ? (documents[0]?.file ?? null) : null)

  return (
    <ul className="space-y-4">
      {documents.map((item) => {
        const expanded = open === item.file
        return (
          <li key={item.file} className="border border-line bg-white">
            <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
              <FileText aria-hidden className="size-8 shrink-0 text-navy" />
              <div className="min-w-0 flex-1">
                <h3 className="text-lg text-navy">{item.title}</h3>
                <p className="text-xs text-muted">
                  {[item.date && formatDate(item.date), item.note, 'PDF'].filter(Boolean).join(' · ')}
                </p>
              </div>
              <div className="flex gap-2">
                {/* Phones cannot show PDFs inside a page, so they open the file directly. */}
                <a href={item.file} target="_blank" rel="noopener" className={cn(action, 'md:hidden')}>
                  <Eye aria-hidden className="size-4" /> View PDF
                </a>
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setOpen(expanded ? null : item.file)}
                  className={cn(action, 'hidden md:inline-flex')}
                >
                  {expanded ? <X aria-hidden className="size-4" /> : <Eye aria-hidden className="size-4" />}
                  {expanded ? 'Close' : 'View PDF'}
                </button>
                <a href={item.file} download className={action}>
                  <Download aria-hidden className="size-4" /> Download
                </a>
              </div>
            </div>
            {expanded && (
              <iframe
                src={item.file}
                title={item.title}
                className="hidden h-[75vh] w-full border-t border-line md:block"
              />
            )}
          </li>
        )
      })}
    </ul>
  )
}
