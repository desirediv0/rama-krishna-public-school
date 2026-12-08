import { Check } from 'lucide-react'
import { AdmissionTimeline } from '@/components/sections/admission-timeline'
import { ImageTextSection } from '@/components/sections/blocks'
import { InfoPage } from '@/components/sections/info-page'
import { ButtonLink } from '@/components/ui/button'
import { Section, SectionHeading } from '@/components/ui/section'
import { admissionAfter, admissionNotice, admissionStages } from '@/lib/content'
import { pageMeta } from '@/lib/metadata'
import { photos } from '@/lib/photos'
import { site } from '@/lib/site'

export const metadata = pageMeta(
  'Admission Process',
  `Admission steps for Bal Vatika to Class VIII, session ${site.session}.`,
  '/admission-process',
)

const steps = [
  { title: 'Enquire', text: 'Send the enquiry form or call the school office.' },
  { title: 'Assessment', text: 'An age-appropriate assessment and meeting, as per the class applied for.' },
  { title: 'Intimation', text: admissionAfter[0] },
  { title: 'Interaction', text: admissionAfter[1] },
  { title: 'Confirmation', text: admissionAfter[2] },
]

const documents = ['Birth certificate of the child', 'Aadhaar card of parent and child', 'Passport-size photographs']

export default function Page() {
  return (
    <InfoPage
      section="admission"
      path="/admission-process"
      title="Admission Process"
      text={`Admission Open ${site.session}`}
      image={photos.graduation.src}
      variant="split"
      cta={{ href: '/admission-enquiry', label: 'Send an enquiry' }}
    >
      <p className="bg-peacock px-5 py-4 text-center font-serif text-lg text-white sm:text-xl">{admissionNotice}</p>
      <Section>
        <SectionHeading center eyebrow="Your journey" title="Five simple steps" />
        <AdmissionTimeline steps={steps} />
      </Section>
      <Section className="bg-navy text-white">
        <SectionHeading light eyebrow="Eligibility" title="Stages of admission" />
        <ul className="grid gap-px bg-white/15 lg:grid-cols-3">
          {admissionStages.map((stage) => (
            <li key={stage.block} data-reveal className="bg-navy p-6">
              <p className="text-[11px] font-extrabold tracking-widest text-amber-300 uppercase">{stage.classes}</p>
              <h3 className="mt-1 text-2xl">{stage.block}</h3>
              <ul className="mt-4 space-y-2.5">
                {stage.points.map((point) => (
                  <li key={point} className="flex gap-3 text-sm leading-6 text-white/80">
                    <Check aria-hidden className="mt-1 size-4 shrink-0 text-amber-300" /> {point}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Section>
      <ImageTextSection eyebrow="Required documents" title="Keep these ready" images={[photos.ptm, photos.art]}>
        <ul className="space-y-3">
          {documents.map((item) => (
            <li key={item} className="flex gap-3 border-b border-line pb-3">
              <Check aria-hidden className="mt-2 size-4 shrink-0 text-peacock" /> {item}
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/admission-form">Fill admission form</ButtonLink>
          <ButtonLink href="/admission-instructions" variant="outline">
            Read instructions
          </ButtonLink>
        </div>
      </ImageTextSection>
    </InfoPage>
  )
}
