'use client'

import { useState } from 'react'
import { Pencil, Plus, Search, Trash2 } from 'lucide-react'
import { PageHeader } from '@/components/admin/page-header'
import { Button } from '@/components/admin/ui/button'
import { Card } from '@/components/admin/ui/card'
import { Input } from '@/components/admin/ui/input'
import { Label } from '@/components/admin/ui/label'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from '@/components/admin/ui/sheet'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/admin/ui/table'

export type Row = { id: string; cells: string[] }

/** Search, table and add/edit sheet used by the website content screens. */
export function DataPage({
  title,
  text,
  action,
  columns,
  rows,
  fileField,
}: {
  title: string
  text: string
  action: string
  columns: string[]
  rows: Row[]
  fileField: string
}) {
  const [query, setQuery] = useState('')
  const [editing, setEditing] = useState<Row | null>(null)
  const shown = rows.filter((row) => row.cells.join(' ').toLowerCase().includes(query.trim().toLowerCase()))
  const open = (row: Row) => setEditing(row)

  return (
    <>
      <PageHeader title={title} text={text}>
        <Button onClick={() => open({ id: '', cells: [] })}>
          <Plus aria-hidden /> {action}
        </Button>
      </PageHeader>

      <div className="relative sm:w-72">
        <Search aria-hidden className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
        <Label htmlFor="search" className="sr-only">
          Search
        </Label>
        <Input
          id="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search…"
          className="bg-white pl-9"
        />
      </div>

      <Card className="gap-0 overflow-hidden py-0">
        <ul className="divide-y md:hidden">
          {shown.map((row) => (
            <li key={row.id} className="flex items-center gap-2 py-3 pr-2 pl-4">
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold break-words text-navy">{row.cells[0]}</p>
                <p className="mt-1 flex flex-wrap gap-x-3 text-xs text-muted-foreground">
                  {row.cells.slice(1).map((cell, index) => (
                    <span key={columns[index + 1]}>
                      {columns[index + 1]}: {cell}
                    </span>
                  ))}
                </p>
              </div>
              <Button variant="ghost" size="icon" aria-label={`Edit ${row.cells[0]}`} onClick={() => open(row)}>
                <Pencil aria-hidden />
              </Button>
              <Button variant="ghost" size="icon" aria-label="Delete (needs the database)" disabled>
                <Trash2 aria-hidden />
              </Button>
            </li>
          ))}
        </ul>
        <div className="hidden md:block">
          <Table>
            <TableHeader className="bg-secondary">
              <TableRow>
                {columns.map((column) => (
                  <TableHead key={column} className="px-4">
                    {column}
                  </TableHead>
                ))}
                <TableHead className="px-4 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {shown.map((row) => (
                <TableRow key={row.id}>
                  {row.cells.map((cell, index) => (
                    <TableCell key={columns[index]} className="px-4 whitespace-normal">
                      {cell}
                    </TableCell>
                  ))}
                  <TableCell className="px-4 text-right whitespace-nowrap">
                    <Button variant="ghost" size="icon" aria-label={`Edit ${row.cells[0]}`} onClick={() => open(row)}>
                      <Pencil aria-hidden />
                    </Button>
                    <Button variant="ghost" size="icon" aria-label="Delete (needs the database)" disabled>
                      <Trash2 aria-hidden />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <p className="border-t px-4 py-3 text-sm text-muted-foreground">
          {shown.length} of {rows.length} entries
        </p>
      </Card>

      <Sheet open={!!editing} onOpenChange={(next) => !next && setEditing(null)}>
        <SheetContent className="admin w-full overflow-y-auto sm:max-w-md">
          <SheetHeader className="border-b">
            <SheetTitle className="text-lg text-navy">{editing?.id ? 'Edit entry' : action}</SheetTitle>
            <SheetDescription>Saving will work once the database is connected.</SheetDescription>
          </SheetHeader>
          <div key={editing?.id} className="space-y-4 px-4">
            {columns.map((column, index) => (
              <div key={column} className="space-y-2">
                <Label htmlFor={column}>{column}</Label>
                <Input id={column} defaultValue={editing?.cells[index] ?? ''} />
              </div>
            ))}
            <div className="space-y-2">
              <Label htmlFor="file">{fileField}</Label>
              <Input id="file" type="file" />
            </div>
          </div>
          <SheetFooter className="border-t">
            <Button disabled>Save</Button>
            <Button variant="outline" onClick={() => setEditing(null)}>
              Cancel
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  )
}
