import { DocumentList } from '@/components/ui/document-list'
import { PageHero } from '@/components/ui/page-hero'
import { Section } from '@/components/ui/section'
import { specialEducator, staffStrength } from '@/lib/content'
import { academicDocuments, disclosureDocuments } from '@/lib/documents'
import { pageMeta } from '@/lib/metadata'
import { site } from '@/lib/site'

export const metadata = pageMeta(
  'Mandatory Public Disclosure',
  'Affiliation, infrastructure, staff and document disclosure.',
  '/public-disclosure',
)

type Row = [string, string]

const tables: { title: string; rows: Row[] }[] = [
  {
    title: 'General Information',
    rows: [
      ['Name of the School', site.name],
      ['Affiliation No.', site.affiliationNo],
      ['School Code', site.schoolCode],
      ['Complete Address', site.address],
      // As published in the school's disclosure; the school should confirm (see CONTENT.md).
      ['Principal Name and Qualification', 'Ms. Kalpana Raghav, MA, B.Ed. and CTET'],
      ['Director', 'Parveen Yadav'],
      ['School Email', site.email],
      ['Contact Details', site.phones.join(', ')],
    ],
  },
  {
    title: 'Affiliation and Recognition',
    rows: [
      ['NOC', 'NOC112024298, issued 31.12.2024'],
      ['Recognising Authority', 'Haryana Board'],
      ['Status of Affiliation', 'Permanent'],
      ['Affiliated since', '01.04.2024'],
      ['Extension of affiliation up to', '01.04.2035'],
      ['Society', 'Kirpa Devi Samaj Kalyan & Shiksha Samiti (valid until dissolved)'],
    ],
  },
  {
    title: 'Infrastructure',
    rows: [
      ['Total campus area', '1.0640 acres'],
      ['Built-up area (ground floor)', '11,678 sq ft'],
      ['Playground area', '34,671.21 sq ft'],
      ['Classrooms', '22 (500 sq ft each)'],
      ['Laboratories', 'Physics 600, Biology 600, Chemistry 900, Composite 600, Computer 600, Mathematics 500 sq ft'],
      ['Library', '1,200 sq ft'],
      ['Internet facility', 'Yes'],
      ['Toilets with partition', 'Girls 10, Boys 10'],
      ['Indoor games, music room, health check-up', 'Yes'],
      ['Swimming pool, dance rooms, gymnasium, hostel', 'No'],
    ],
  },
  {
    title: 'Staff',
    rows: [
      ['Principal', '1'],
      ...staffStrength.map((item): Row => [item.label, String(item.value)]),
      ['Teacher–section ratio', '1:20'],
      ['Special Educator and Wellness Teacher', `${specialEducator.name} (${specialEducator.qualification})`],
    ],
  },
  {
    title: 'Enrolment 2025–26',
    rows: [
      ['Bal Vatika I', '20'],
      ['Bal Vatika II', '22'],
      ['Bal Vatika III', '25'],
      ['Class I', '28'],
      ['Class II', '27'],
      ['Class III', '26'],
      ['Class IV', '33'],
      ['Class V', '24'],
      ['Class VI', '14'],
      ['Class VII', '23'],
      ['Class VIII', '17'],
    ],
  },
  {
    title: 'Academic and Payment Information',
    rows: [
      ['Academic session', 'April to March'],
      ['Vacation period', '31 May to 1 July'],
      ['Admission period', 'November to March'],
      ['Salary bank', 'HDFC Bank Ltd. (single cheque transfer advice)'],
      ['EPFO Establishment ID', 'GNGGN3685607000'],
      ['Grievance redressal contact', `${site.email}, ${site.phones[0]}`],
    ],
  },
]

export default function Page() {
  return (
    <>
      <PageHero
        variant="plain"
        title="Mandatory Public Disclosure"
        text="Affiliation, infrastructure, staff and documents."
        crumbs={[{ label: 'Public Disclosure' }]}
      />
      <Section containerClassName="max-w-4xl space-y-12">
        {tables.map((table) => (
          <table key={table.title} className="w-full table-fixed border border-line text-left text-sm">
            <caption className="mb-4 text-left font-serif text-2xl text-navy">{table.title}</caption>
            <tbody>
              {table.rows.map(([label, value]) => (
                <tr key={label} className="border-b border-line">
                  <th scope="row" className="w-2/5 bg-surface p-3 align-top font-semibold break-words text-navy sm:p-4">
                    {label}
                  </th>
                  <td className="p-3 break-words sm:p-4">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ))}
        <div>
          <h2 className="mb-5 text-2xl text-navy">Documents</h2>
          <DocumentList documents={[...disclosureDocuments, ...academicDocuments]} />
        </div>
      </Section>
    </>
  )
}
