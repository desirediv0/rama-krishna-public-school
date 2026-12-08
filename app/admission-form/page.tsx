import { AdmissionForm } from '@/components/forms/admission-form'
import { TextLink } from '@/components/ui/button'
import { PageHero } from '@/components/ui/page-hero'
import { Section } from '@/components/ui/section'
import { pageMeta } from '@/lib/metadata'
import { site } from '@/lib/site'

export const metadata = pageMeta(
  'Admission Form',
  `Online admission form for ${site.session} at Rama Krishna Public School.`,
  '/admission-form',
)

export default function Page() {
  return (
    <>
      <PageHero
        variant="plain"
        title="Admission Form"
        text={`Admission Open ${site.session}. Fields marked * are required.`}
        crumbs={[{ label: 'Admission', href: '/admission-process' }, { label: 'Admission Form' }]}
      />
      <Section containerClassName="max-w-4xl">
        <AdmissionForm />
        <p className="mt-8 print:hidden">
          <TextLink href="/admission-instructions">Read the admission instructions</TextLink>
        </p>
      </Section>
    </>
  )
}
