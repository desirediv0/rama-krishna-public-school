import { ButtonLink } from '@/components/ui/button'
import { Section } from '@/components/ui/section'

export default function NotFound() {
  return (
    <Section containerClassName="text-center">
      <p className="font-serif text-7xl text-navy">404</p>
      <h1 className="mt-4 text-3xl text-navy">Page not found</h1>
      <p className="mt-3 mb-8 text-muted">The page you are looking for has moved or does not exist.</p>
      <ButtonLink href="/">Back to home</ButtonLink>
    </Section>
  )
}
