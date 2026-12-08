import { ReferralForm } from '@/components/forms/contact-forms'
import { PageHero } from '@/components/ui/page-hero'
import { Section } from '@/components/ui/section'
import { pageMeta } from '@/lib/metadata'

export const metadata = pageMeta(
  'Refer a Friend',
  'Recommend Rama Krishna Public School to another family.',
  '/refer-a-friend',
)

export default function Page() {
  return (
    <>
      <PageHero
        variant="plain"
        title="Refer a Friend"
        text="Know a family looking for a school? Share their details with us, with their permission."
        crumbs={[{ label: 'Refer a Friend' }]}
      />
      <Section containerClassName="max-w-3xl">
        <ReferralForm />
      </Section>
    </>
  )
}
