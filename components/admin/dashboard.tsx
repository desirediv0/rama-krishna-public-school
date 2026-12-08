'use client'

import Link from 'next/link'
import { ArrowRight, FileText, Images, Inbox, MailWarning, Newspaper } from 'lucide-react'
import { PageHeader } from '@/components/admin/page-header'
import { personOf, phoneOf, when } from '@/components/admin/submissions-table'
import { Badge } from '@/components/admin/ui/badge'
import { Button } from '@/components/admin/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/admin/ui/card'
import { forms, getForm } from '@/lib/forms'
import { useSubmissions } from '@/lib/submissions'
import { cn } from '@/lib/utils'

export type Counts = { albums: number; photos: number; news: number; documents: number; years: [string, number][] }

function Bar({ label, value, max, tone }: { label: string; value: number; max: number; tone: string }) {
  return (
    <li>
      <p className="flex justify-between gap-3 text-sm">
        <span>{label}</span>
        <span className="font-bold text-navy">{value}</span>
      </p>
      <div className="mt-1.5 h-2 rounded-full bg-secondary">
        <div className={cn('h-full rounded-full', tone)} style={{ width: `${max ? (value / max) * 100 : 0}%` }} />
      </div>
    </li>
  )
}

export function Dashboard({ counts }: { counts: Counts }) {
  const all = useSubmissions()
  const unread = all.filter((item) => !item.read).length
  const byForm = forms.map((form) => ({ ...form, total: all.filter((item) => item.form === form.id).length }))
  const maxForm = Math.max(0, ...byForm.map((form) => form.total))
  const maxYear = Math.max(0, ...counts.years.map(([, total]) => total))

  const stats = [
    { label: 'Total submissions', value: all.length, note: `${unread} new`, icon: Inbox, tone: 'bg-blue-600' },
    { label: 'Unread', value: unread, note: 'Waiting to be seen', icon: MailWarning, tone: 'bg-rose-600' },
    {
      label: 'Gallery albums',
      value: counts.albums,
      note: `${counts.photos} photos`,
      icon: Images,
      tone: 'bg-emerald-600',
    },
    {
      label: 'News & notices',
      value: counts.news,
      note: `${counts.documents} PDF files`,
      icon: Newspaper,
      tone: 'bg-amber-500',
    },
  ]

  return (
    <>
      <PageHeader title="Dashboard" text="Website forms and content at a glance.">
        <Button asChild>
          <Link href="/admin/submissions">
            <Inbox aria-hidden /> View submissions
          </Link>
        </Button>
      </PageHeader>

      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, value, note, icon: Icon, tone }) => (
          <li key={label}>
            <Card className="py-5">
              <CardContent className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-muted-foreground">{label}</p>
                  <p className="mt-2 text-3xl font-extrabold text-navy">{value}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{note}</p>
                </div>
                <span className={cn('grid size-11 place-items-center rounded-xl text-white', tone)}>
                  <Icon aria-hidden className="size-5" />
                </span>
              </CardContent>
            </Card>
          </li>
        ))}
      </ul>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Submissions by form</CardTitle>
            <CardDescription>Which form is used the most</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {byForm.map((form) => (
                <Bar key={form.id} label={form.name} value={form.total} max={maxForm} tone="bg-navy" />
              ))}
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Gallery albums by year</CardTitle>
            <CardDescription>Events published on the website</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {counts.years.map(([year, total]) => (
                <Bar key={year} label={year} value={total} max={maxYear} tone="bg-emerald-600" />
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent submissions</CardTitle>
          <CardDescription>The latest five</CardDescription>
        </CardHeader>
        <CardContent>
          {all.length ? (
            <ul className="divide-y">
              {all.slice(0, 5).map((item) => (
                <li key={item.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 py-3">
                  <span className="grid size-10 place-items-center rounded-full bg-secondary font-bold text-navy">
                    {personOf(item).charAt(0).toUpperCase()}
                  </span>
                  <p className="mr-auto text-sm font-bold text-navy">
                    {personOf(item)}
                    <span className="block font-normal text-muted-foreground">{phoneOf(item)}</span>
                  </p>
                  <Badge variant="secondary">{getForm(item.form).name}</Badge>
                  <span className="text-xs text-muted-foreground">{when(item.createdAt)}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="py-6 text-center text-sm text-muted-foreground">No form has been filled in yet.</p>
          )}
          <Button asChild variant="link" className="mt-2 px-0">
            <Link href="/admin/forms">
              <FileText aria-hidden /> See all website forms <ArrowRight aria-hidden />
            </Link>
          </Button>
        </CardContent>
      </Card>
    </>
  )
}
