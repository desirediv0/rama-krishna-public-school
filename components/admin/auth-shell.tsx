import Image from 'next/image'
import { site } from '@/lib/site'

/** Two-column frame of the sign-in screens. */
export function AuthShell({ title, text, children }: { title: string; text: string; children: React.ReactNode }) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <div className="relative hidden lg:block">
        <Image src="/images/campus/campus.webp" alt="" fill sizes="50vw" className="object-cover" priority />
        <div className="absolute inset-0 bg-linear-to-t from-navy-dark via-navy-dark/70 to-navy-dark/30" />
        <div className="absolute inset-x-0 bottom-0 p-12 text-white">
          <p className="font-serif text-4xl">{site.name}</p>
          <p className="mt-3 max-w-md text-white/80">
            Manage the gallery, news, circulars and enquiries of the school website.
          </p>
        </div>
      </div>
      <div className="grid place-items-center px-5 py-12">
        <div className="w-full max-w-sm">
          <Image src="/images/logo.webp" alt={site.name} width={96} height={96} className="mx-auto h-24 w-auto" />
          <h1 className="mt-6 text-center text-3xl text-navy">{title}</h1>
          <p className="mt-2 mb-8 text-center text-sm text-muted-foreground">{text}</p>
          {children}
        </div>
      </div>
    </div>
  )
}
