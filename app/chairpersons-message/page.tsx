import { UserRound } from '@/components/ui/color-icons'
import { AnimatedImage, ImageTextSection, QuoteBand } from '@/components/sections/blocks'
import { InfoPage } from '@/components/sections/info-page'
import { TextLink } from '@/components/ui/button'
import { Eyebrow, Section } from '@/components/ui/section'
import { mission, vision } from '@/lib/content'
import { pageMeta } from '@/lib/metadata'
import { photos } from '@/lib/photos'

export const metadata = pageMeta(
  'Chairperson’s Message',
  'Message from the Chairperson of Rama Krishna Public School.',
  '/chairpersons-message',
)

export default function Page() {
  return (
    <InfoPage
      section="campus"
      path="/chairpersons-message"
      title="Chairperson’s Message"
      text="Leadership that keeps character and learning together."
      image={photos.stage.src}
      variant="split"
    >
      <Section>
        <div className="grid gap-8 lg:grid-cols-[18rem_1fr]">
          <div className="grid aspect-4/5 place-items-center bg-navy">
            <UserRound aria-label="Chairperson photograph not yet available" className="size-24 text-white/30" />
          </div>
          <div data-reveal className="self-center">
            <Eyebrow>From the Chairperson</Eyebrow>
            <h2 className="mt-3 text-3xl text-navy sm:text-4xl">Message coming soon</h2>
            <p className="mt-4 max-w-xl leading-8 text-muted">
              The Chairperson’s message and photograph will be published here. Meanwhile, read from our Director and
              Principal.
            </p>
            <div className="mt-6 flex flex-wrap gap-8">
              <TextLink href="/directors-message">Director’s Message</TextLink>
              <TextLink href="/principals-message">Principal’s Message</TextLink>
            </div>
          </div>
        </div>
      </Section>
      <QuoteBand quote={vision} by="Our school vision" image={photos.ground.src} />
      <ImageTextSection
        eyebrow="School philosophy"
        title="What we work towards"
        images={[photos.courtyard, photos.art]}
      >
        {mission.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </ImageTextSection>
      <Section className="pt-0 sm:pt-0 lg:pt-0">
        <AnimatedImage {...photos.graduation} sizes="100vw" className="aspect-21/9" />
      </Section>
    </InfoPage>
  )
}
