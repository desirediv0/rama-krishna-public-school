import type { Metadata } from 'next'

// Keeps every admin page out of search results.
export const metadata: Metadata = {
  title: { default: 'Admin', template: '%s | Admin' },
  robots: { index: false, follow: false, nocache: true },
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <div className="admin min-h-dvh bg-surface text-foreground">{children}</div>
}
