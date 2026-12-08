import Image from 'next/image'
import { Clock, Mail, Phone } from '@/components/ui/color-icons'
import { EnquiryForm } from '@/components/forms/enquiry-form'
import { InfoPage } from '@/components/sections/info-page'
import { Section } from '@/components/ui/section'
import { admissionNotice } from '@/lib/content'
import { pageMeta } from '@/lib/metadata'
import { photos } from '@/lib/photos'
import { site, telHref } from '@/lib/site'

export const metadata = pageMeta(
  'Enquiry Form',
  `Send an admission enquiry to Rama Krishna Public School for ${site.session}.`,
  '/admission-enquiry',
)

export default function Page() {
  return (
    <InfoPage
      section="admission"
      path="/admission-enquiry"
      title="Admission Enquiry"
      text={`Admission Open ${site.session}. Share your details or call ${site.phones[1]}.`}
      variant="band"
    >
      <Section className="bg-surface">
        <div className="grid overflow-hidden bg-white shadow-xl lg:grid-cols-[24rem_1fr]">
          <aside className="relative isolate flex min-h-96 flex-col justify-end p-6 text-white sm:p-8">
            <Image
              src={photos.art.src}
              alt=""
              fill
              sizes="(min-width:1024px) 24rem, 100vw"
              className="-z-20 object-cover"
            />
            <div
              aria-hidden
              className="absolute inset-0 -z-10 bg-linear-to-t from-navy-dark via-navy-dark/80 to-navy/30"
            />
            <h2 className="text-2xl">Admissions Office</h2>
            <p className="mt-2 text-sm text-amber-300">{admissionNotice}</p>
            <div className="mt-5 space-y-3 text-sm">
              {[...site.phones].reverse().map((phone) => (
                <a key={phone} href={telHref(phone)} className="flex gap-3 text-lg font-bold hover:underline">
                  <Phone aria-hidden className="mt-1.5 size-4 shrink-0" /> {phone}
                </a>
              ))}
              <a href={`mailto:${site.email}`} className="flex gap-3 break-all hover:underline">
                <Mail aria-hidden className="size-4 shrink-0" /> {site.email}
              </a>
              <p className="flex gap-3">
                <Clock aria-hidden className="size-4 shrink-0" /> {site.officeHours}
              </p>
            </div>
          </aside>
          <EnquiryForm />
        </div>
      </Section>
    </InfoPage>
  )
}
