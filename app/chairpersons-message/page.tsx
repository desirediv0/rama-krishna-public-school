import { MessageLayout } from '@/components/sections/message'
import { chairperson } from '@/lib/content'
import { pageMeta } from '@/lib/metadata'
import { photos } from '@/lib/photos'

export const metadata = pageMeta(
  'Chairperson’s Message',
  `A message from ${chairperson.name}, Chairperson of Rama Krishna Public School.`,
  '/chairpersons-message',
  chairperson.image.src,
)

export default function Page() {
  return (
    <MessageLayout
      variant="letter"
      person={chairperson}
      title="Chairperson’s Message"
      path="/chairpersons-message"
      images={[photos.graduation, photos.courtyard, photos.ground]}
      pullQuote="Our vision is to build a school where learning inspires innovation, values shape character, and every child is empowered to create a better tomorrow."
    />
  )
}
