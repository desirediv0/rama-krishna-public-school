import type { Metadata, Viewport } from 'next'
import { Manrope, Playfair_Display } from 'next/font/google'
import { Footer } from '@/components/layout/footer'
import { Header } from '@/components/layout/header'
import { FloatingSocial } from '@/components/layout/social-icons'
import { SiteChrome } from '@/components/layout/site-chrome'
import { MotionProvider } from '@/components/motion/provider'
import { site } from '@/lib/site'
import './globals.css'

const body = Manrope({ subsets: ['latin'], variable: '--font-body' })
const display = Playfair_Display({ subsets: ['latin'], variable: '--font-display' })

const description =
  'Rama Krishna Public School is a co-educational English-medium school in Sector 69, Gurugram. Admission open for 2027–28.'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}, Sector 69 Gurugram`, template: `%s | ${site.name}` },
  description,
  openGraph: {
    title: site.name,
    description,
    type: 'website',
    siteName: site.name,
    images: ['/images/campus/campus.webp'],
  },
  icons: { icon: '/images/logo.webp', apple: '/images/logo.webp' },
}

export const viewport: Viewport = { themeColor: '#2E3966' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`} data-scroll-behavior="smooth">
      <body>
        <a
          href="#main"
          className="sr-only z-50 bg-navy px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
        >
          Skip to content
        </a>
        <MotionProvider>
          <SiteChrome
            header={<Header />}
            footer={
              <>
                <Footer />
                <FloatingSocial />
              </>
            }
          >
            {children}
          </SiteChrome>
        </MotionProvider>
      </body>
    </html>
  )
}
