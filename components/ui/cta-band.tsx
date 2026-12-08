import Image from 'next/image'
import { Phone } from '@/components/ui/color-icons'
import { site, telHref } from '@/lib/site'
import { ButtonLink, buttonClass } from './button'
import { Container } from './section'

export function CtaBand({
  title = `Admission Open ${site.session}`,
  text = 'Visit the campus or send us an enquiry. Our admissions team will get back to you.',
  image = '/images/gallery/150-years-completion-of-vande-matram/3.webp',
}: {
  title?: string
  text?: string
  image?: string
}) {
  return (
    <section className="relative isolate overflow-hidden text-white print:hidden">
      <div data-parallax="8" className="absolute inset-x-0 -inset-y-12 -z-20">
        <Image src={image} alt="" fill sizes="100vw" className="object-cover" />
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-navy/90" />
      <Container className="flex flex-col gap-6 py-10 sm:py-14 lg:flex-row lg:items-center lg:justify-between">
        <div data-reveal>
          <h2 className="text-3xl sm:text-4xl">{title}</h2>
          <p className="mt-2 max-w-xl text-white/80">{text}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/admission-enquiry" variant="light">
            Admission Enquiry
          </ButtonLink>
          <a href={telHref(site.phones[1])} className={buttonClass('ghostLight')}>
            <Phone aria-hidden className="size-4" />
            {site.phones[1]}
          </a>
        </div>
      </Container>
    </section>
  )
}
