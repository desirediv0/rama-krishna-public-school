'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  ClipboardList,
  ExternalLink,
  FileText,
  Images,
  Inbox,
  LayoutDashboard,
  LogOut,
  Newspaper,
  type LucideIcon,
} from 'lucide-react'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from '@/components/admin/ui/sidebar'
import { useSubmissions } from '@/lib/submissions'

type Link_ = { href: string; label: string; icon: LucideIcon }

export const groups: { label: string; links: Link_[] }[] = [
  {
    label: 'Overview',
    links: [{ href: '/admin', label: 'Dashboard', icon: LayoutDashboard }],
  },
  {
    label: 'Forms',
    links: [
      { href: '/admin/submissions', label: 'Submissions', icon: Inbox },
      { href: '/admin/forms', label: 'All forms', icon: ClipboardList },
    ],
  },
  {
    label: 'Website content',
    links: [
      { href: '/admin/gallery', label: 'Gallery', icon: Images },
      { href: '/admin/news', label: 'News & Events', icon: Newspaper },
      { href: '/admin/circulars', label: 'Circulars', icon: FileText },
    ],
  },
]

export function AppSidebar() {
  const pathname = usePathname()
  const { setOpenMobile } = useSidebar()
  const unread = useSubmissions().filter((item) => !item.read).length

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b border-sidebar-border">
        <div className="flex items-center gap-3 py-1 group-data-[collapsible=icon]:justify-center">
          <Image
            src="/images/logo.webp"
            alt=""
            width={40}
            height={40}
            className="size-10 shrink-0 rounded-lg bg-white object-contain p-0.5 group-data-[collapsible=icon]:size-8"
          />
          <p className="truncate text-sm leading-tight font-extrabold group-data-[collapsible=icon]:hidden">
            Rama Krishna
            <span className="block text-xs font-medium opacity-60">Admin panel</span>
          </p>
        </div>
      </SidebarHeader>
      <SidebarContent>
        {groups.map((group) => (
          <SidebarGroup key={group.label}>
            <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
            <SidebarMenu>
              {group.links.map(({ href, label, icon: Icon }) => (
                <SidebarMenuItem key={href}>
                  <SidebarMenuButton asChild isActive={pathname === href} tooltip={label} className="h-10">
                    <Link href={href} onClick={() => setOpenMobile(false)}>
                      <Icon aria-hidden />
                      <span>{label}</span>
                    </Link>
                  </SidebarMenuButton>
                  {href === '/admin/submissions' && unread > 0 && <SidebarMenuBadge>{unread}</SidebarMenuBadge>}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip="View website">
              <Link href="/">
                <ExternalLink aria-hidden />
                <span>View website</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip="Sign out">
              <Link href="/admin/login">
                <LogOut aria-hidden />
                <span>Sign out</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
