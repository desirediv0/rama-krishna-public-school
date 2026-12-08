'use client'

import { usePathname } from 'next/navigation'

/** Public header and footer. The admin panel has its own layout, so they are left out there. */
export function SiteChrome({
  header,
  footer,
  children,
}: {
  header: React.ReactNode
  footer: React.ReactNode
  children: React.ReactNode
}) {
  const admin = usePathname().startsWith('/admin')
  return (
    <>
      {!admin && header}
      <main id="main">{children}</main>
      {!admin && footer}
    </>
  )
}
