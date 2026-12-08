import { MessageLayout } from '@/components/sections/message'
import { principal } from '@/lib/content'
import { pageMeta } from '@/lib/metadata'
import { photos } from '@/lib/photos'

export const metadata = pageMeta(
  'Principal’s Message',
  `A message from ${principal.name}, Principal of Rama Krishna Public School.`,
  '/principals-message',
  principal.image.src,
)

export default function Page() {
  return (
    <MessageLayout
      variant="letter"
      person={principal}
      title="Principal’s Message"
      path="/principals-message"
      images={[photos.physics, photos.art, photos.library]}
      pullQuote="Innovation begins with curiosity, learning grows through exploration, and excellence is achieved through perseverance."
    />
  )
}
