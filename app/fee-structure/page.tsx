import { Ban, Phone, Wallet } from '@/components/ui/color-icons'
import { FeeEnquiry } from '@/components/forms/fee-enquiry'
import { FeatureList, ImageTextSection } from '@/components/sections/blocks'
import { InfoPage } from '@/components/sections/info-page'
import { Section, SectionHeading } from '@/components/ui/section'
import { admissionNotice } from '@/lib/content'
import { pageMeta } from '@/lib/metadata'
import { photos } from '@/lib/photos'
import { site, telHref } from '@/lib/site'

export const metadata = pageMeta(
  'Fee Structure',
  `Fee information for ${site.session}: no admission or annual charges.`,
  '/fee-structure',
)

const highlights = [
  { icon: Ban, title: 'No admission charges', text: `For session ${site.session}.` },
  { icon: Ban, title: 'No annual charges', text: 'Nothing extra every year.' },
  { icon: Wallet, title: 'Composite fee only', text: 'One fee head to plan for.' },
  { icon: Phone, title: 'Class-wise amounts', text: `Call ${site.phones[1]} during office hours.` },
]

const rows = [
  { head: 'Admission charges', value: 'No charges' },
  { head: 'Annual charges', value: 'No charges' },
  { head: 'Composite fee', value: 'Contact the school office' },
]

export default function Page() {
  return (
    <InfoPage
      section="admission"
      path="/fee-structure"
      title="Fee Structure"
      text={admissionNotice}
      image={photos.library.src}
      inset={photos.building.src}
      variant="overlap"
    >
      <Section>
        <FeatureList items={highlights} />
      </Section>
      <Section className="bg-surface">
        <SectionHeading eyebrow={`Session ${site.session}`} title="Fee heads" />
        <div className="overflow-x-auto bg-white">
          <table className="w-full text-left">
            <caption className="sr-only">Fee heads for session {site.session}</caption>
            <thead className="bg-navy text-white">
              <tr>
                <th scope="col" className="p-4">
                  Fee head
                </th>
                <th scope="col" className="p-4">
                  Details
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.head} className="border-t border-line">
                  <th scope="row" className="p-4 font-serif text-lg text-navy">
                    {row.head}
                  </th>
                  <td className="p-4 text-muted">{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
      <ImageTextSection eyebrow="Class-wise fee" title="Ask for your child’s class" images={[photos.smartClass]}>
        <p>
          Share your name, class and phone number, or call{' '}
          <a href={telHref(site.phones[1])} className="font-bold text-navy">
            {site.phones[1]}
          </a>{' '}
          ({site.officeHours}).
        </p>
        <FeeEnquiry />
      </ImageTextSection>
    </InfoPage>
  )
}
