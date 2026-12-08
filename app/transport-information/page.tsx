import { Bus, Cctv, MapPinned, UserRound } from '@/components/ui/color-icons'
import { FeatureList, ImageTextSection } from '@/components/sections/blocks'
import { InfoPage } from '@/components/sections/info-page'
import { Notice, Section } from '@/components/ui/section'
import { pageMeta } from '@/lib/metadata'
import { photos } from '@/lib/photos'
import { site } from '@/lib/site'

export const metadata = pageMeta(
  'Transport Information',
  'GPS-enabled school buses with CCTV, each accompanied by a nanny.',
  '/transport-information',
  photos.bus.src,
)

const features = [
  { icon: Bus, title: 'School’s own buses', text: 'Run as per the standard norms of the government.' },
  { icon: MapPinned, title: 'GPS enabled', text: 'For the security of our learners.' },
  { icon: Cctv, title: 'CCTV on board', text: 'Buses are equipped with CCTV cameras.' },
  { icon: UserRound, title: 'Nanny on every bus', text: 'Each bus is accompanied by a nanny.' },
]

export default function Page() {
  return (
    <InfoPage
      section="parents"
      path="/transport-information"
      title="Transport Information"
      text="Safe travel between home and school."
      image={photos.bus.src}
    >
      <Section className="bg-navy">
        <FeatureList items={features} light />
      </Section>
      <ImageTextSection eyebrow="Safety first" title="Watched from gate to gate" images={[photos.bus, photos.cctv]}>
        <p>The entire school campus is under CCTV surveillance, and school buses are equipped with CCTV and GPS.</p>
        <Notice title="Routes and charges">
          <p>
            For bus routes, pick-up points and transport charges, please call the school office on {site.phones[0]}.
          </p>
        </Notice>
      </ImageTextSection>
    </InfoPage>
  )
}
