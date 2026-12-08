import { AppSidebar } from '@/components/admin/app-sidebar'
import { Topbar } from '@/components/admin/topbar'
import { SidebarInset, SidebarProvider } from '@/components/admin/ui/sidebar'
import { TooltipProvider } from '@/components/admin/ui/tooltip'

export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <TooltipProvider>
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset className="min-w-0 bg-surface">
          <Topbar />
          <div className="space-y-6 p-4 sm:p-6">{children}</div>
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  )
}
