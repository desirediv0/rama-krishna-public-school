import { Clock, Mail, MapPin, Phone } from '@/components/ui/color-icons'
import { ContactForm } from '@/components/forms/contact-forms'
import { PageHero } from '@/components/ui/page-hero'
import { Section, SectionHeading } from '@/components/ui/section'
import { campusImages } from '@/lib/content'
import { pageMeta } from '@/lib/metadata'
import { site, telHref } from '@/lib/site'

export const metadata = pageMeta('Contact Us', `Contact Rama Krishna Public School, ${site.address}.`, '/contact')

type Line = { text: string; href?: string }

const cards: { icon: typeof MapPin; title: string; lines: Line[] }[] = [
  { icon: MapPin, title: 'Address', lines: [{ text: site.address }] },
  { icon: Phone, title: 'Phone', lines: site.phones.map((phone) => ({ text: phone, href: telHref(phone) })) },
  { icon: Mail, title: 'Email', lines: [{ text: site.email, href: `mailto:${site.email}` }] },
  { icon: Clock, title: 'Office hours', lines: [{ text: site.officeHours }] },
]

export default function Page() {
  return (
    <>
      <PageHero
        title="Contact Us"
        text="Have a question or need assistance? Reach out to us."
        crumbs={[{ label: 'Contact Us' }]}
        image={campusImages.campus.src}
      />
      <Section>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(({ icon: Icon, title, lines }) => (
            <li key={title} className="border border-t-4 border-line border-t-navy p-6">
              <Icon aria-hidden className="size-6 text-navy" />
              <h2 className="mt-4 text-lg text-navy">{title}</h2>
              {lines.map((line) => (
                <p key={line.text} className="mt-1 text-sm break-words text-muted">
                  {line.href ? (
                    <a href={line.href} className="hover:text-navy hover:underline">
                      {line.text}
                    </a>
                  ) : (
                    line.text
                  )}
                </p>
              ))}
            </li>
          ))}
        </ul>
        <div className="mt-16 grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Write to us" title="Send a message" className="mb-6 md:mb-6" />
            <ContactForm />
          </div>
          <iframe
            title="Map showing Rama Krishna Public School"
            src={`https://maps.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`}
            loading="lazy"
            className="h-full min-h-96 w-full border border-line"
          />
        </div>
      </Section>
    </>
  )
}
