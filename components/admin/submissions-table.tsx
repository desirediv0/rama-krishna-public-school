'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Download, Eye, Inbox, Search, Trash2 } from 'lucide-react'
import { PageHeader } from '@/components/admin/page-header'
import { Badge } from '@/components/admin/ui/badge'
import { Button } from '@/components/admin/ui/button'
import { Card } from '@/components/admin/ui/card'
import { Input } from '@/components/admin/ui/input'
import { Label } from '@/components/admin/ui/label'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/admin/ui/sheet'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/admin/ui/table'
import { forms, getForm, type FormId } from '@/lib/forms'
import { markRead, removeSubmission, useSubmissions, type Submission } from '@/lib/submissions'
import { cn } from '@/lib/utils'

export const when = (iso: string) => new Date(iso).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })

const pick = (item: Submission, pattern: RegExp) => item.fields.find((field) => pattern.test(field.label))?.value ?? '—'
export const personOf = (item: Submission) => pick(item, /^(name|your name|parent name|first name)$/i)
export const phoneOf = (item: Submission) => pick(item, /phone|your number|mobile/i)

function downloadCsv(items: Submission[]) {
  // A leading quote stops spreadsheet programs from running a value as a formula.
  const cell = (value: string) => `"${value.replace(/^[=+\-@]/, "'$&").replaceAll('"', '""')}"`
  const rows = items.map((item) =>
    [getForm(item.form).name, when(item.createdAt), ...item.fields.map((field) => `${field.label}: ${field.value}`)]
      .map(cell)
      .join(','),
  )
  const url = URL.createObjectURL(new Blob(['﻿' + rows.join('\r\n')], { type: 'text/csv' }))
  const link = Object.assign(document.createElement('a'), { href: url, download: 'form-submissions.csv' })
  link.click()
  URL.revokeObjectURL(url)
}

export function SubmissionsTable() {
  const all = useSubmissions()
  const [form, setForm] = useState<FormId | null>(null)
  const [query, setQuery] = useState('')
  const [openId, setOpenId] = useState<string | null>(null)
  const open = all.find((item) => item.id === openId)
  const rows = all.filter(
    (item) =>
      (!form || item.form === form) &&
      item.fields.some((field) => field.value.toLowerCase().includes(query.trim().toLowerCase())),
  )

  const view = (id: string) => {
    setOpenId(id)
    markRead(id)
  }

  return (
    <>
      <PageHeader title="Submissions" text="Everything filled in on the website forms.">
        <Button variant="outline" onClick={() => downloadCsv(rows)} disabled={!rows.length}>
          <Download aria-hidden /> Export CSV
        </Button>
      </PageHeader>

      <div className="flex flex-wrap items-center gap-2">
        <div className="-mx-4 flex w-[calc(100%+2rem)] gap-2 overflow-x-auto px-4 pb-1 sm:contents">
          {[{ id: null, name: 'All' }, ...forms].map((item) => (
            <Button
              key={item.name}
              className="shrink-0"
              size="sm"
              variant={form === item.id ? 'default' : 'outline'}
              aria-pressed={form === item.id}
              onClick={() => setForm(item.id)}
            >
              {item.name}
              <span className="opacity-60">{all.filter((s) => !item.id || s.form === item.id).length}</span>
            </Button>
          ))}
        </div>
        <div className="relative w-full sm:ml-auto sm:w-64">
          <Search aria-hidden className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Label htmlFor="search" className="sr-only">
            Search submissions
          </Label>
          <Input
            id="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search name, phone…"
            className="bg-white pl-9"
          />
        </div>
      </div>

      <Card className="gap-0 overflow-hidden py-0">
        <ul className="divide-y lg:hidden">
          {rows.map((item) => (
            <li key={item.id}>
              <button type="button" onClick={() => view(item.id)} className="w-full space-y-1.5 p-4 text-left">
                <span className="flex items-start justify-between gap-3">
                  <span className="min-w-0 font-bold break-words text-navy">{personOf(item)}</span>
                  <Badge variant={item.read ? 'secondary' : 'default'}>{item.read ? 'Seen' : 'New'}</Badge>
                </span>
                <span className="block text-sm">{phoneOf(item)}</span>
                <span className="block text-xs text-muted-foreground">
                  {getForm(item.form).name} · {when(item.createdAt)}
                </span>
              </button>
            </li>
          ))}
        </ul>
        <div className="hidden lg:block">
          <Table>
            <TableHeader className="bg-secondary">
              <TableRow>
                {['Name', 'Phone', 'Form', 'Page', 'Received', 'Status', ''].map((head) => (
                  <TableHead key={head} className="px-4">
                    {head}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((item) => (
                <TableRow key={item.id} className={cn(!item.read && 'font-semibold')}>
                  <TableCell className="px-4">{personOf(item)}</TableCell>
                  <TableCell className="px-4">{phoneOf(item)}</TableCell>
                  <TableCell className="px-4">{getForm(item.form).name}</TableCell>
                  <TableCell className="px-4 text-muted-foreground">{getForm(item.form).page}</TableCell>
                  <TableCell className="px-4">{when(item.createdAt)}</TableCell>
                  <TableCell className="px-4">
                    <Badge variant={item.read ? 'secondary' : 'default'}>{item.read ? 'Seen' : 'New'}</Badge>
                  </TableCell>
                  <TableCell className="px-4 text-right">
                    <Button variant="outline" size="sm" onClick={() => view(item.id)}>
                      <Eye aria-hidden /> View
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        {!rows.length && (
          <div className="px-4 py-14 text-center">
            <Inbox aria-hidden className="mx-auto size-10 text-muted-foreground" />
            <p className="mt-3 font-bold text-navy">No submissions {all.length ? 'match' : 'yet'}</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Fill a form on the website in this browser and it will appear here.
            </p>
            <Button asChild variant="outline" className="mt-4">
              <Link href="/admission-enquiry">Open enquiry form</Link>
            </Button>
          </div>
        )}
      </Card>

      <Sheet open={!!open} onOpenChange={(next) => !next && setOpenId(null)}>
        <SheetContent className="admin w-full gap-0 overflow-y-auto sm:max-w-md">
          {open && (
            <>
              <SheetHeader className="border-b">
                <SheetTitle className="text-lg text-navy">{getForm(open.form).name}</SheetTitle>
                <SheetDescription>
                  From page {getForm(open.form).page} · {when(open.createdAt)}
                </SheetDescription>
              </SheetHeader>
              <dl className="space-y-4 p-4">
                {open.fields.map((field) => (
                  <div key={field.label} className="rounded-lg border bg-surface p-3">
                    <dt className="text-xs font-bold text-muted-foreground">{field.label}</dt>
                    <dd className="mt-1 text-sm break-words whitespace-pre-wrap">{field.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="border-t p-4">
                <Button
                  variant="destructive"
                  className="w-full"
                  onClick={() => {
                    if (!window.confirm('Delete this submission? It cannot be recovered.')) return
                    removeSubmission(open.id)
                    setOpenId(null)
                  }}
                >
                  <Trash2 aria-hidden /> Delete submission
                </Button>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </>
  )
}
