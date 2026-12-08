import Link from 'next/link'
import { CtaBand } from '@/components/ui/cta-band'
import { DocumentList } from '@/components/ui/document-list'
import { PageHero, type HeroProps } from '@/components/ui/page-hero'
import { Container, Section, SectionHeading } from '@/components/ui/section'
import { pageDocuments } from '@/lib/documents'
import { activityLinks, admissionLinks, campusLinks, facilityLinks, parentLinks } from '@/lib/site'
import { cn } from '@/lib/utils'

const sections = {
  facilities: { title: 'Facilities', links: facilityLinks },
  campus: { title: 'Campus', links: campusLinks },
  admission: { title: 'Admission', links: admissionLinks },
  activities: { title: 'Activities', links: activityLinks },
  parents: { title: 'Parent Zone', links: parentLinks },
}

/** Sibling pages of a menu section, as a scrollable tab bar. */
function SubNav({ section, path }: { section: keyof typeof sections; path: string }) {
  const { title, links } = sections[section]
  return (
    <nav aria-label={title} className="border-b border-line bg-white print:hidden">
      <Container className="flex items-stretch gap-1 overflow-x-auto">
        <p className="hidden shrink-0 items-center bg-peacock px-4 font-serif text-white md:flex">{title}</p>
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            aria-current={link.href === path ? 'page' : undefined}
            className={cn(
              'shrink-0 border-b-3 px-3 py-4 text-[13px] font-bold transition-colors hover:text-navy',
              link.href === path ? 'border-peacock text-navy' : 'border-transparent text-muted',
            )}
          >
            {link.label}
          </Link>
        ))}
      </Container>
    </nav>
  )
}

/** Inner page frame: hero, section tabs, the page's own sections, any PDFs, call to action. */
export function InfoPage({
  section,
  path,
  children,
  ...hero
}: Omit<HeroProps, 'crumbs' | 'label'> & {
  section: keyof typeof sections
  path: string
  children: React.ReactNode
}) {
  const { title, links } = sections[section]
  const documents = pageDocuments[path]
  return (
    <>
      <PageHero
        {...hero}
        label={title}
        crumbs={[
          { label: title, href: section === 'facilities' ? '/facilities' : links[0].href },
          { label: hero.title },
        ]}
      />
      <SubNav section={section} path={path} />
      {children}
      {documents && (
        <Section>
          <SectionHeading eyebrow="Downloads" title="Documents" />
          <DocumentList documents={documents} />
        </Section>
      )}
      <CtaBand />
    </>
  )
}
