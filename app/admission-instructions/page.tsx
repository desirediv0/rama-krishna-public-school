import { Check } from 'lucide-react'
import { AnimatedImage } from '@/components/sections/blocks'
import { InfoPage } from '@/components/sections/info-page'
import { ButtonLink } from '@/components/ui/button'
import { Section } from '@/components/ui/section'
import { pageMeta } from '@/lib/metadata'
import { photos } from '@/lib/photos'
import { site } from '@/lib/site'

export const metadata = pageMeta(
  'Admission Instructions',
  'Eligibility, assessment, documents and contact instructions for admission.',
  '/admission-instructions',
)

const groups = [
  {
    title: 'Age and seats',
    items: [
      'Bal Vatika 1: 3+ years. Bal Vatika 2: 4+ years. Bal Vatika 3: 5+ years.',
      'Admission is possible through the year, depending on the seats available in the class.',
    ],
  },
  {
    title: 'Assessment',
    items: [
      'Classes I–V: age-appropriate assessment in English, Hindi and Mathematics, followed by a meeting.',
      'Classes VI–VIII: age-appropriate aptitude test in English, Hindi, Mathematics and Science.',
    ],
  },
  {
    title: 'Documents to enclose',
    items: ['Birth certificate of the child.', 'Aadhaar card of parent and child.', 'Passport-size photographs.'],
  },
  {
    title: 'Confirmation',
    items: [
      'The school sends an official intimation to shortlisted students and invites parents for an informal interaction.',
      'After confirmation, parents receive the list of documents and formalities to be completed.',
    ],
  },
  {
    title: 'Queries',
    items: [
      `Write to the Admissions Department at ${site.email} or by letter to ${site.address}.`,
      `Office timings: ${site.officeHours}. Phone: ${site.phones.join(', ')}.`,
    ],
  },
]

export default function Page() {
  return (
    <InfoPage
      section="admission"
      path="/admission-instructions"
      title="Admission Instructions"
      text={`Please read before applying for ${site.session}.`}
      image={photos.smartClass.src}
      variant="split"
    >
      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_20rem]">
          <ol className="grid gap-4 sm:grid-cols-2">
            {groups.map((group, index) => (
              <li key={group.title} data-reveal className="border border-line p-6 last:bg-surface sm:last:col-span-2">
                <p className="font-serif text-4xl text-peacock/40">0{index + 1}</p>
                <h2 className="text-2xl text-navy">{group.title}</h2>
                <ul className="mt-4 space-y-3">
                  {group.items.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-7 break-words text-ink/80">
                      <Check aria-hidden className="mt-1.5 size-4 shrink-0 text-peacock" />
                      <span className="min-w-0">{item}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
          <aside className="space-y-3 lg:sticky lg:top-28">
            <AnimatedImage {...photos.ptm} sizes="20rem" className="aspect-4/3" />
            <AnimatedImage {...photos.courtyard} sizes="20rem" className="aspect-4/3" />
            <ButtonLink href="/admission-form" className="w-full">
              Open admission form
            </ButtonLink>
          </aside>
        </div>
      </Section>
    </InfoPage>
  )
}
