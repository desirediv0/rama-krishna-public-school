import Link from 'next/link'
import { Mail, MapPin, Phone } from '@/components/ui/color-icons'
import { Container } from '@/components/ui/section'
import { activityLinks, admissionLinks, campusLinks, parentLinks, site, telHref, type NavLink } from '@/lib/site'
import { Logo } from './logo'
import { SocialIcons } from './social-icons'

const quickLinks: NavLink[] = [
  { label: 'Facilities', href: '/facilities' },
  { label: 'Activities', href: activityLinks[0].href },
  { label: 'Gallery', href: '/gallery' },
  { label: 'News & Events', href: '/news-events' },
  { label: 'Curriculum & Circulars', href: '/curriculum' },
  { label: 'Co-Curricular', href: '/co-curricular' },
  { label: 'Achievements', href: '/achievements' },
  { label: 'Contact Us', href: '/contact' },
]

function Column({ title, links }: { title: string; links: NavLink[] }) {
  return (
    <div>
      <h2 className="mb-4 text-lg">{title}</h2>
      <ul className="space-y-2.5 text-sm text-white/70">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="transition-colors hover:text-white hover:underline">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Footer() {
  return (
    <footer className="bg-navy text-white print:hidden">
      <Container className="grid gap-10 py-14 lg:grid-cols-[1.3fr_2.7fr] lg:py-20">
        <div>
          <Logo light />
          <p className="mt-5 max-w-sm text-sm leading-7 text-white/70">
            A co-educational English-medium school in Sector 69, Gurugram, very close to the Aravalli Hills.
          </p>
          <address className="mt-6 space-y-3 text-sm text-white/80 not-italic">
            <p className="flex gap-3">
              <MapPin aria-hidden className="mt-0.5 size-4 shrink-0" /> {site.address}
            </p>
            {site.phones.map((phone) => (
              <a key={phone} href={telHref(phone)} className="flex gap-3 hover:underline">
                <Phone aria-hidden className="mt-0.5 size-4 shrink-0" /> {phone}
              </a>
            ))}
            <a href={`mailto:${site.email}`} className="flex gap-3 break-all hover:underline">
              <Mail aria-hidden className="mt-0.5 size-4 shrink-0" /> {site.email}
            </a>
          </address>
          <SocialIcons className="mt-6" />
        </div>
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <Column title="Quick Links" links={quickLinks} />
          <Column title="Campus" links={campusLinks} />
          <Column title="Admission" links={admissionLinks} />
          <Column title="Parent Zone" links={parentLinks} />
        </div>
      </Container>
      <div className="border-t border-white/15">
        <Container className="flex flex-col gap-2 py-5 text-xs text-white/65 sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. Affiliation No. {site.affiliationNo}.
          </p>
          <p className="flex gap-5">
            <Link href="/public-disclosure" className="hover:text-white">
              Mandatory Public Disclosure
            </Link>
            <Link href="/refer-a-friend" className="hover:text-white">
              Refer a Friend
            </Link>
          </p>
        </Container>
      </div>
    </footer>
  )
}
