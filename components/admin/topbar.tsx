'use client'

import { usePathname } from 'next/navigation'
import { groups } from '@/components/admin/app-sidebar'
import { Badge } from '@/components/admin/ui/badge'
import { Separator } from '@/components/admin/ui/separator'
import { SidebarTrigger } from '@/components/admin/ui/sidebar'

export function Topbar() {
  const pathname = usePathname()
  const current = groups.flatMap((group) => group.links).find((link) => link.href === pathname)

  return (
    <header className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b bg-white px-4">
      <SidebarTrigger />
      <Separator orientation="vertical" className="h-5!" />
      <p className="truncate text-sm font-bold text-navy">{current?.label}</p>
      <Badge variant="outline" className="ml-auto border-amber-300 bg-amber-50 text-amber-800">
        Preview<span className="hidden sm:inline"> — no database</span>
      </Badge>
    </header>
  )
}
