import { MessageLayout } from '@/components/sections/message'
import { director } from '@/lib/content'
import { pageMeta } from '@/lib/metadata'
import { photos } from '@/lib/photos'

export const metadata = pageMeta(
  'Director’s Message',
  `A message from ${director.name}, Director of Rama Krishna Public School.`,
  '/directors-message',
  director.image.src,
)

export default function Page() {
  return (
    <MessageLayout
      variant="editorial"
      person={director}
      title="Director’s Message"
      path="/directors-message"
      images={[photos.smartClass, photos.ground, photos.choir]}
      pullQuote="The true strength in our classroom lies in collaboration of learners, not in the knowledge of one expert."
    />
  )
}
